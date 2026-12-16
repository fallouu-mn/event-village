# Rapport design 2c — l'accueil et la fin des écrans

Branche `design/accueil`, partie de `main` à `4fc21f16e8` (fusion de la 2b). **Aucune migration de base, paiement
intact** (aucun fichier de `components/payment`, `app/paiement`, `lib/payments`, `app/api/payments` touché), aucun test
retiré, aucun seuil baissé, aucun budget JS relevé.

**Runs complets : 4/4** (1194 n° 1, 1201 n° 2, 1203 n° 3, 1204 n° 4 — verdicts plus bas) ; **un 5ᵉ complet,
autorisé par Fallou**, confirme le dernier ajustement ci-dessous (retrait de la ville, nouvel ordre, aperçu JPEG,
captures avec mise en avant) sur le commit qui le lance.

## Pourquoi l'accueil n'est pas générique (phrase du directeur artistique)

> Tout ce qu'on voit est réel et d'ici : de vraies photos d'Afrique de l'Ouest sous le même voile brun-orangé de la
> marque, les vraies sorties mises en avant en tête de page — et rien d'autre à lire : ni accroche, ni promesse,
> ni rangée inventée ; les portes, les catégories et leurs vrais nombres parlent.

## Nouvelle direction du 14/12 au soir (en cours — prime sur tout ce qui suit dans ce rapport)

Décisions de Fallou (passation `docs/passation-2c-opencode.md`, tête + section « Tous les appareils », dernier
ajustement avant le 5ᵉ complet) : accueil simple et direct, sans texte de présentation ; héros et « À la une » =
seules mises en avant (lot 13b), **sans doublon par tranche** (héros = 5 premières au plus, « À la une » = les
suivantes ; `lib/events/sponsored-split.ts` ; test d'absence de doublon et d'indépendance à la ville) ;
**aucun filtre de ville** : l'accueil montre toujours toutes les villes — bouton de ville de l'en-tête, puce sous
l'en-tête, mémoire sur l'appareil (`ev-city` pour l'accueil), exception documentée dans
`lib/events/city-preference.ts` et l'inventaire `docs/legal/a-verifier.md` K7, `lib/home/city.ts`, `CityPicker` et
`CityButton` sont **retirés** (la confidentialité publiée, versionnée, n'avait de toute façon pas bougé — voir le
correctif du complet n° 2) ; « Parrainez vos amis » aux taux STANDARD de
`referral_config` (jamais en dur, jamais le mot « Ambassadeur » sur l'accueil — test) ; « Comment ça marche » en bas,
visiteurs seulement (`VisitorsOnly`), segmenté billet/salle/table selon `hallsEnabled`/`tablesEnabled`, 3 étapes
courtes ; ordre final (décision de Fallou) : en-tête → héros mis en avant → « À la une » → catégories → « Tout
explorer → » → portes → Comment ça marche → Vous organisez + Parrainez (côte à côte dès la tablette) → Installer →
pied de page ; **sans mise en avant, la page commence aux catégories** (ni héros ni « À la une »), qui deviennent
le premier contenu : leur première image est alors prioritaire (`firstPriority`), ainsi que la première porte —
plus grande image du premier écran et élément LCP mesuré (run 1206 : 2,76 s porte en différé, hors seuil) ;
adaptation à tout appareil (décision 7 :
recherche plein écran sous `lg` / déroulant dès `lg`, héros jamais en 4:5 en paysage et ≤ 560 px dès `lg`, flèches
du héros au survol et au clavier, À la une 1/2/3 colonnes (4 dès `2xl` si ≥ 4 cartes), rien au-delà de 1 280 px).
En-tête : menu, logo, loupe sous `lg`, champ visible dès `lg`, **bouton clair/sombre remis dans l'en-tête** (en plus
du pied du menu ; masqué sous 360 px pour tenir dès 320 px), cloche, profil ou connexion, encoche iPhone
(`safe-area-inset-top`). Logo : **toujours visible, au moins le symbole, dès 320 px** (décision de
Fallou du 14/12 soir, qui remplace le masquage sous 360 px de la passation puis le masquage sous 400 px essayé).
Recherche : un seul moteur
étendu à des groupes Événements/Salles/Restaurants/Organisateurs (route `/api/events/search` ; slug organisateur
seulement si partenaire VALIDE, sinon Explorer), récentes supprimables une par une (`removeRecentSearch`), puces
catégories, retour/effacer en plein écran, flèches haut/bas dans les résultats.

**Vérifications demandées par Fallou (relecture du code, 14/12)** :
- Salle : **aucun acompte nul** — pourcentage 1 à 100 %, montant fixe ≥ 1 F CFA (`lib/halls/hall.service.ts:129-161`,
  contrainte schéma `20261122000002…:52-54,170-176`) ; mais la totalité peut être payée d'emblée (part `INTEGRAL`,
  `lib/halls/queries.ts:433-442`). Le texte « Payez l'acompte ou la totalité par Wave ou Orange Money » est donc
  juste tel quel ; la confirmation mène au justificatif (`lib/notifications/catalog.ts`, `#justificatif`) et le solde
  a une date limite, sinon annulation (`DELAI_DEPASSE`).
- Table : les **deux cas existent** (`confirmation_mode` AUTO/MANUELLE par établissement,
  `lib/tables/table.service.ts:75` ; arbre `table_reserve` `20261129000002…:731-771` : AUTO confirmée tout de suite,
  MANUELLE en attente de réponse) ; l'acompte n'existe que si `deposit_per_person` est fixé (« Vide = réservation
  gratuite », `VenueForm.tsx:638`). Le texte proposé était faux en mode manuel (confirmation non garantie) et sur
  l'heure gardée (heure choisie + délai d'absence affiché dans la confirmation, `20261129000004…:65`) : étape 3
  adaptée en « Confirmation immédiate, ou après l'acceptation de l'établissement ; table gardée jusqu'à l'heure
  indiquée dans la confirmation ».

**Run complet n° 1 (1194, sur l'ancien accueil `51a42e87c1`) : rouge, lu en entier.** Responsive vert (254 résultats,
0 défaut) ; construction, budgets JS, seed et e2e verts. Deux suites seulement en échec (vérifié dans les journaux
par job : tests-3 et tests-4, une suite chacun) — deux **régressions du lot 2c** (au run 1184, fusion 2b, tout était
vert sauf « Pilotage — Aperçu ») : `design1b-fiche` (attente `sizes` non mise à jour au format paysage D5 de l'étape 5)
et `design1c-administration` (squelette de l'administration non aligné sur le KPI compact). Corrigées le 14/12 à
23:10 dans ce worktree : attente `sizes={landscape ? POSTER_SIZES_LANDSCAPE : POSTER_SIZES}` (ancienne valeur
`sizes={POSTER_SIZES}` — même force, adaptée au comportement D5, aucun seuil touché) et `KpiCardSkeleton compact`
dans `app/admin/loading.tsx` (aucun test modifié) ; les deux suites relues vertes en local. Les « recopies » des
journaux sont les simulations volontaires de `lot13-0-bornes` (suite PASS, 18,4 s) : aucun rouge manifeste.
Mesure mobile **faussée** (machine CI trop rapide, ×7 hors plage — accueil médiane 87 non concluante, LCP 1,96 s et
CLS 0,000 dans les tours mesurés) : relancée seule ensuite (`ci-perf: oui`, hors budget). À rejuger au run complet
n° 2 sur le nouvel accueil.

**Run rapide 1195 (`6fc43cf48d`, premier essai de la nouvelle direction) : rouge de construction.** 13 erreurs de
type dans le nouveau test des mises en avant (casts `never[]`) et mauvais chemin de suite dans le trailer rapide
(`tests/schema/stock-public-9ter` au lieu de `tests/parcours/…`, module introuvable). Corrigé en `dc0082dd07`.

**Run rapide 1196 (`dc0082dd07`, mesure relancée) : rouge, trois causes distinctes.** Construction et budgets verts ;
contrôles responsive verts (256 résultats, 0 défaut bloquant) mais **arrêts** sur `accueil` et `accueil-connecte`
(le harnais attend un h1 « Accueil » que la nouvelle page n'avait plus — ajouté en masqué) ; job rapide rouge sur
`stock-public-9ter` (inventaire des clés du DTO sans le nouveau `partnerSlug`) ; job responsive rouge sur les
espérances de l'ancien accueil (`lot12e2` : rangée « Plats du jour » ; `carte-b` : aperçu de la carte) et captures
rouges sur les écrans `accueil`/`accueil-ville`/`accueil-dernieres-places`. Mesure mobile cette fois **conclusive et
hors seuil** : accueil **89** (médiane [87 ; 89 ; 88 ; 92 ; 91], LCP = photo de la première porte, le seed de mesure
n'a aucune mise en avant — d'où la priorité conditionnelle de la première porte), Mes billets 85, fiche 92 ; toucher
Explorer en timeouts répétés. Correctifs du lot : h1 masqué, inventaire DTO complété, specs/écrans adaptés
ci-dessus, modale de ville différée. À rejuger au run suivant.

**Run rapide 1197 (`362f0d3ca5`) : rapide vert, mesure verte, responsive rouge sur trois défauts à 320 px.**
Rapide vert (dont `stock-public-9ter` corrigé). Mesure **conclusive verte en une tentative** : accueil **96**
(LCP 1,81 s, première porte prioritaire), fiche 95, Mes billets **90** (TBT 394 ms) — les différés du 362f (modale
de ville, première porte) y sont déjà ; les différés d'en-tête suivants (`CityButton`, `city-events`) restent à
re-mesurer. Responsive : 256 résultats, **3 défauts bloquants** à 320 px — débordement horizontal de l'accueil
(487 px : le contrôle segmenté « Comment ça marche », libellés longs en `whitespace-nowrap` — corrigé en
enveloppant, `SegmentedControl` partagé) et de l'accueil connecté (352 px, même cause mesurée avant masquage) ;
captures rouges sur `recherche-instantanee`/`recherche-recentes` (premier `[data-ev-search]` = champ masqué sous
`lg` — filtré visible), `accueil-ville` (les deux boutons de ville « visibles » : les variantes arbitraires
`max-[399px]`/`min-[400px]` ne sont pas générées — remplacées par le palier configuré `xs`/400 px) et
`accueil-dernieres-places` déplacé sur Explorer (carte à défiler d'abord). À rejuger au run suivant.

### Tests modifiés par la nouvelle direction (ancienne → nouvelle valeur)

| Fichier | Ancienne valeur | Nouvelle valeur | Raison |
| --- | --- | --- | --- |
| `tests/schema/design2c-accueil.test.ts` | rangées Ce soir/week-end et bande de confiance sur la page ; accroche « Dalal ak jàmm » une fois ; héros D3 (sizes 720 px, cadre fixe) | rangées retirées (fonctions pures gardées) ; accroche absente ; héros grande photo (sizes 640/1280/1200, paysage borné, flèches) ; + suites décisions 1 à 7 (partage par ville, parrainage, segmenté, en-tête, groupes de recherche, carte d'installation) | nouvelle direction |
| `tests/parcours/decouverte-ecrans.test.ts` | Populaires puis `<HomeNearby` sous « À la une » ; HomeDiscovery monté sur la page | mises en avant partagées héros/liste ; HomeDiscovery non monté (composant gardé) | nouvelle direction |
| `tests/schema/accueil-b.test.ts` | `exploreHref({ quand: 'soir'/'weekend' })` attendus dans `app/page.tsx` | absents de la page (liens gardés dans Explorer) | rangées retirées |
| `tests/schema/design1b-cache-invalidation.test.ts` | caches `cachedFeatured`/`cachedPopular` étiquetés `accueil` dans `data.server.ts` | absents ; mises en avant lues dans le catalogue étiqueté (`sponsoredSlides(sponsoredOf(catalog), now)`) | nouvelle direction |
| `tests/schema/l12e2-plats-du-jour.test.ts` | rangée « Plats du jour » dans la page ; `dishes` + `HOME_DISHES_LIMIT` dans `data.server.ts` ; `<Form action="/explore">` de l'accueil | rangée retirée (seul `dishCount` pour la pastille est lu) ; loupe de l'en-tête (`data-ev-search`) | nouvelle direction |
| `e2e/theme-animation.responsive.spec.ts` | bouton de thème visible directement à 390 px | ouverture du menu d'abord, bouton au pied du menu | thème déplacé (décision 7) |
| `e2e/support/screens.ts` | écran `accueil-ville` : combobox « Près de chez vous » ; écrans recherche via `#accueil-recherche` | `data-ev-ville=dakar` + bouton de ville de l'en-tête ; ouverture via `[data-ev-search]` | nouvelle direction |
| `e2e/support/responsive-pages.ts` | accueil anonyme seul | + `accueil-connecte` (rôle client) | décision 7 |
| `tests/parcours/stock-public-9ter.test.ts` | inventaire `CARD_KEYS` sans `partnerSlug` | + `partnerSlug` (DTO du catalogue) | recherche organisateurs groupée (nouveau champ, inventaire complété) |
| `e2e/carte-b.responsive.spec.ts` | aperçu de la carte sur l'accueil (« Partout au Sénégal », tuiles à la vue) | accueil sans aperçu ni tuile, contrôles responsive et capture des portes | aperçu retiré par la nouvelle direction ; la preuve « aucune tuile avant ouverture » reste sur Explorer |
| `e2e/support/screens.ts` | `accueil` : région À la une/Populaires ; `accueil-ville` : combobox « Près de chez vous » ; `accueil-dernieres-places` sur `/` | `accueil` : porte Événements ; `accueil-ville` : `data-ev-ville` + bouton visible filtré ; badge prouvé sur `/explore` | nouvelle direction (plus de rangée ni de « Près de chez vous » sur l'accueil) |
| `tests/schema/design2c-accueil.test.ts` (carte-photo) | jamais `priority` dans `PhotoCard` | `priority` optionnelle explicite, première porte seule et seulement sans héros | sans mise en avant, la première porte est l'élément principal (mesure 1196) |
| `tests/parcours/temps-reel-hook.test.ts` | îlot temps réel présent sur l'accueil | restauré (`HomeLive` remonté dans la page) | la réécriture de la page l'avait retiré avec les anciens îlots (contrat O5) |
| `tests/parcours/uxb-ecrans.test.ts` + `tests/schema/uxa-vocabulaire.test.ts` | étapes de confiance dans `app/page.tsx` (« choisissez une catégorie et le nombre de billets ») | mêmes formulations dans `app/_accueil/HowItWorks.tsx` (« Choisissez votre événement et vos billets ») | les étapes ont déménagé dans le segmenté (décisions 5) ; aucun « tarif »/`type de places » |
| `tests/schema/l13b-ecrans.test.ts` | mention « Sponsorisé » attendue aussi dans `data.server.ts` | attendue dans `FeaturedList.tsx` (badge ajouté sur chaque carte À la une) | le libellé vit sur les cartes, comme dans le héros |
| `tests/schema/design1d-vitrine.test.ts` | aucun `next/dynamic` dans `AppLayout.tsx` | respecté : `CityButton` en `React.lazy` (`lazyPart`) | `next/dynamic` dans l'en-tête commun est interdit depuis le run 504 |
| `docs/legal/confidentialite.md` | exception ville ajoutée au §11 | **retirée** : le fichier doit rester identique à la migration `20270115000002` (T1) ; exception écrite dans `lib/events/city-preference.ts` et l'inventaire `docs/legal/a-verifier.md` (K7) | textes légaux versionnés, aucune migration dans ce lot |
| `docs/recette-billetterie.md` | citations `decouverte-ecrans.test.ts:98/157/301/317/332/346/353` | recalées sur les lignes actuelles (99/158/302/318/333/350/357) | lignes décalées par la réécriture des tests d'accueil |
| `tests/helpers/design-files.ts` | — | + `FeaturedList`, `CityPicker`, `HowItWorks` | nouveaux fichiers du design |
| `tests/schema/design2c-accueil.test.ts` (partage) | partage PAR VILLE (`sponsoredPlaces`, rangs toutes villes/par ville, `cityRules`, disjonction par contexte) | partage par tranche (`lib/events/sponsored-split.ts` : héros = 5 premières distinctes, liste = suivantes, indifférent à la ville) + suite « aucun filtre de ville » (fichiers et mémoire retirés) | retrait de la ville (décision de Fallou) |
| `tests/schema/design2c-accueil.test.ts` (ordre, priorité, en-tête) | portes avant catégories ; première porte prioritaire sans héros ; bouton/puce de ville, thème au pied du menu seul | catégories avant les portes ; première catégorie prioritaire sans mise en avant ; plus de ville ; thème dans l'en-tête dès 360 px (toujours au pied du menu) | nouvel ordre + en-tête (décision de Fallou) |
| `tests/schema/design2c-accueil.test.ts` (aperçu) | clés de cache v2 ; aucun contrôle de format/poids de l'aperçu d'événement dans cette suite | clés v3 ; JPEG (`quality: 82`, dégressif jusqu'à `300 * 1024`), `Content-Type: image/jpeg` | aperçu WhatsApp ≤ 300 Ko |
| `tests/parcours/design1d-partage-prive.test.ts` | publié → **PNG** 1200 × 630 (signature PNG, dimensions, type `image/png`) | publié → **JPEG** 1200 × 630 **≤ 300 Ko** (signature JPEG, dimensions lues au segment SOF, type `image/jpeg`, poids ≤ 300 Ko asserté) — **règle au moins aussi stricte** (format + dimensions + poids maximum nouveau) | aperçu WhatsApp ≤ 300 Ko (décision de Fallou) |
| `e2e/fumee.spec.ts` (aperçu) | type `image/png`, capture `apercu-partage__ce-soir.png` | type `image/jpeg`, poids ≤ 300 Ko asserté, capture `apercu-partage__ce-soir.jpg` (même nombre de lignes) | aperçu WhatsApp ≤ 300 Ko |
| `e2e/support/screens.ts` | écran `accueil-ville` (ville gardée, bouton de ville) | écran **retiré** ; + écran `vitrine-accueil` (section « Accueil » de `/vitrine-design`, les deux essais de l'idée F défilés à l'écran) | retrait de la ville ; capture idée F (décision de Fallou) |
| `e2e/perf.spec.ts` | marqueur d'affichage utile : portes d'entrée (`nav[aria-label="Portes d'entrée"] a`) | marqueur : première carte de catégorie (les catégories ouvrent la page sans mise en avant), portes en repli | nouvel ordre, mesure du premier contenu utile |
| `e2e/theme-animation.responsive.spec.ts` | bouton de thème au pied du menu (ouverture du menu d'abord) | bouton de thème dans l'en-tête dès 360 px, visible directement à 390 px (mêmes contrôles d'icône, de nom annoncé, de transitions et de mémoire) | thème remis dans l'en-tête (décision de Fallou) |
| `tests/helpers/design-files.ts` | + `CityPicker`, `CityButton` (nouvelle direction) | − ces deux fichiers (supprimés) ; la liste ne fait que grandir **sauf fichiers supprimés** | retrait de la ville |
| `e2e/lot2c-mise-en-avant.responsive.spec.ts` | — (nouveau) | spec dédiée : 7 mises en avant actives semées en SQL local, ordre + aucun doublon prouvés au navigateur, captures 390 sombre / 360 clair / 1440 sombre (+ « À la une » défilée), promotions retirées en fin de spec | capture « avec mise en avant » obligatoire (décision de Fallou) |
| `design-system/event-village/MASTER.md` | en-tête avec ville, portes avant catégories, « une carte-photo n'est jamais prioritaire », partage sans l'aperçu d'événement | en-tête sans ville (thème dès 360 px), ordre final, première catégorie prioritaire sans mise en avant, aperçu d'événement JPEG ≤ 300 Ko | cohérence avec l'état final |
| `tests/parcours/decouverte-ecrans.test.ts` (correctif 1206) | `<FeaturedList events={sponsored} places={places} />` (« la liste reçoit toutes les mises en avant et leurs places ») | `<FeaturedList events={featuredEvents} />` (« la liste reçoit les suivantes, tranche serveur ») — un seul sous-test était rouge au 1206 | la page passe la tranche, plus les places (retrait de la ville) |
| `tests/schema/lfin-finitions.test.ts` (correctif 1206) | `<CategoryRow categories={…} />` (« rangée sous le bandeau ») | `<CategoryRow categories={…} firstPriority={sponsored.length === 0} />` — un seul sous-test était rouge au 1206 | première catégorie prioritaire sans mise en avant |
| `tests/schema/design2c-accueil.test.ts` (correctif 1206) | en-tête : `min-[360px]:flex` ; portes : jamais `firstPriority` | en-tête : palier configuré `hidden p360:flex` (+ `p360: '360px'` dans `tailwind.config.ts`) ; première porte prioritaire sans mise en avant (LCP 2,76 s au 1206) | variante arbitraire non générée (1206) ; mesure LCP de l'accueil |
| `tests/schema/design2c-accueil.test.ts` (retouches 1207) | en-tête : `hidden p360:flex` (thème visible à toutes les largeurs ≥ 360 px) ; panneau texte du héros `lg:w-[56%]`, fondu `calc(100% - 6rem)` | en-tête : `hidden p360:flex lg:hidden` ; panneau `lg:w-[60%]`, fondu `calc(100% - 3.5rem)` | compression du champ de recherche à 1024 px (1207) ; texte d'affiche fantôme au milieu du héros sur ordinateur (retouche Fallou sur les captures du 1206) |
| `tests/schema/design2c-accueil.test.ts` (correctif 1208) | en-tête : `hidden p360:flex lg:hidden` | en-tête : `ev-header-theme hidden p360:flex` + règle `@media (min-width: 1024px)` explicite dans `globals.css` | le bloc `p360:` est émis après `lg:` : `lg:hidden` perdait, le bouton restait visible à 1024 px (capture d'échec du 1208) |
| `tests/schema/accueil-b.test.ts` (idée F) | rotation tenue par le trait `[data-ev-bar]` (`evBannerBar`, `scaleX`) | tenue par le remplissage du point `.ev-hero-point::after` (`evPointFill`, `scale`), mêmes durées (5 s), pause et mouvement réduit assertés à l'identique | idée F essai 2 retenu par Fallou, posé sur le héros (orange plein, sans dégradé ni halo) |
| `tests/schema/design2c-accueil.test.ts` (héros téléphone) | affiche en couverture recadrée (`object-cover object-[50%_22%]`) partout ; cadre 4:5/16:9/21:9 en grille ; h1 masqué premier enfant du conteneur `space-y` (espace vide de 48/64 px sous l'en-tête) | contenue (`object-contain`) sur fond flou `posterBlur` au téléphone/tablette, panneau en dessous, zone `max-h-[42svh]` ; couverture seulement sur ordinateur ; h1 sorti du conteneur `space-y` (plus d'espace sous l'en-tête, aucune marge négative) | décisions de Fallou : jamais rogner l'affiche, bouton visible sans défiler à 390 × 844, cause de l'espace corrigée à la source |
| `tests/parcours/stock-public-9ter.test.ts` | inventaire `CARD_KEYS` sans `posterBlur` | + `posterBlur` (DTO du catalogue) | fond flou du héros et des cartes sans second téléchargement (aucune donnée de stock ajoutée) |

## Ce que la 2c change

### L'accueil (décisions 1 à 7)

Ordre de la page, tel que décidé par Fallou (dernier ajustement) : en-tête (menu, logo, loupe, thème dès 360 px,
cloche, profil ou connexion) ; héros des mises en avant ; « À la une » ; catégories ; gros bouton « Tout explorer → » ;
portes d'entrée ; « Comment ça marche » (visiteurs seulement) ; « Vous organisez un événement ? » et « Parrainez vos
amis » côte à côte dès la tablette ; carte « Installer l'application » ; pied de page. Sans mise en avant : ni héros
ni « À la une », la page commence aux catégories. Aucune ville n'est filtrée : toutes les villes, toujours.

| Décision | Ce qui est fait |
| --- | --- |
| 1. Portes d'entrée | Cartes-photos (`components/ui/PhotoCard.tsx`) : Événements toujours ; Salles de fête et Restaurants et tables seulement si `features.halls_enabled` / `features.tables_enabled` est ouvert (fermés au lancement : la porte Événements est alors seule, en pleine largeur). Vraie photo, titre gras, ligne d'aide, voile de marque calculé au pire cas, zoom de 200 ms au toucher, coupé par « réduire les animations ». |
| 2. Héros et « À la une » | Les seules mises en avant (lot 13b), sans doublon : le héros tourne sur les 5 premières (rotation de 5 s, flèches précédent/suivant dès `lg` au survol et au clavier), « À la une » montre les suivantes en grandes cartes avec badge « Sponsorisé » (`lib/events/sponsored-split.ts`, tranché côté serveur). Aucune mise en avant : ni héros ni liste ; jusqu'à 5 : héros seul, liste absente. |
| 3. Catégories | Cartes-photos dans une rangée défilante au téléphone, grille dès 640 px (`app/_accueil/CategoryRow.tsx`), chacune mène à Explorer filtré par le serveur et dit le vrai nombre de sorties. Sans mise en avant, elles ouvrent la page : première image prioritaire (élément principal du premier écran). |
| 4. Héros grande photo | Affiche en couverture, texte sur la couleur pleine de l'affiche sous le voile de marque, jamais en 4:5 en paysage (hauteur bornée à 560 px dès `lg`) ; compte à rebours à moins de 48 h calculé sur le téléphone ; « réduire les animations » coupe la rotation, première vue affichée. |
| 5. Images | Huit photos réelles (Unsplash, licence libre), une seule famille de traitement, voile `#3B1A0C` → `#9A3412` plus dense en sombre, deux dosages montrés dans `/vitrine-design` (A retenu), noms stables dans `public/accueil/`, AVIF/WebP ≤ 40 Ko par carte, `sizes` bornés, fond de voile pendant le chargement, chargement différé ; prioritaire seulement la première catégorie quand aucune mise en avant ne précède (premier contenu utile). Crédits et poids : `docs/design/credits-images.md`. |
| 6. Cinq ajouts | « Comment ça marche » pour les visiteurs seulement (îlot `VisitorsOnly`), segmenté billet/salle/table aux textes vérifiés dans le code ; urgence réelle (« Dernières places » seulement quand c'est vrai, « Ce soir · 20:00 » / « Demain » calculés sur le téléphone) ; cœur des favoris sur les cartes ; « Vous organisez un événement ? » avec le seul dégradé de la page, « Vendre mes billets » ; « Parrainez vos amis » aux taux STANDARD de `referral_config`, jamais en dur. |
| 7. Ordre | Ordre final ci-dessus (catégories avant les portes depuis le dernier ajustement). Retirés de l'accueil : l'accroche « Dalal ak jàmm », la bande de confiance, « En ce moment », « Près de chez vous », la rangée « Plats du jour » (sa pastille reste sur la porte Restaurants), « Ce soir »/« Ce week-end », « Cette semaine », « Gratuits », les rangées « Par catégorie », la carte « Une salle pour votre fête ? ». |

### Où se voit maintenant la visibilité payante

Rien de ce qu'un organisateur a payé ne disparaît ; la mise en avant se voit à trois endroits :

1. **Héros** : seuls les événements sponsorisés y tournent (5 s, 5 premières au plus), en tête de page.
2. **À la une** : les suivantes, en grandes cartes avec badge « Sponsorisé », juste après le héros.
3. **Explorer** : toujours trié sponsorisés d'abord (inchangé).

Les rangées retirées (« Ce soir », « Ce week-end », « Cette semaine », « Gratuits », « Par catégorie ») ne montraient
pas de mise en avant propre : leurs événements restent dans Explorer.

### Idées A à G

| Idée | Décision de Fallou | Fait |
| --- | --- | --- |
| A. Aperçu WhatsApp | oui, priorité, et un par événement | Image de l'accueil refaite depuis une photo de la famille (`public/images/og-image.png`, 1 200 × 630, **217 Ko**, script `scripts/og-accueil.tsx` pour la refaire) ; aperçu de chaque événement sur son affiche floutée et voilée (`lib/og/event-preview.server.tsx`, clés de cache v3), rendu en **JPEG 1 200 × 630 ≤ 300 Ko** (seuil WhatsApp, décision de Fallou : conversion après le PNG de satori, qualités dégressives 82 → 46 jusqu'au seuil ; l'ancien PNG pesait **437 Ko** mesurés). Le test impose format, dimensions et poids maximum — règle au moins aussi stricte que l'ancien PNG (voir « Tests modifiés »). |
| B. Carte de fin | oui | Le gros bouton « Tout explorer → » (pleine largeur sur téléphone) sous les catégories, et « Voir tout » sur « À la une » ; les cartes de fin des rangées « Ce soir » sont retirées avec elles. |
| C. Vibration | oui, Android | 12 ms au toucher d'une carte-photo (`HapticTouch`, un seul écouteur), rien en « réduire les animations ». |
| D. Installation | oui, après le premier billet | Proposée dans Mes billets une seule fois ; « Plus tard » = pas avant 30 jours ; liens des magasins prévus (`STORE_LINKS`) pour plus tard. Mémoire sur l'appareil, sans donnée du compte (classée au test de déconnexion). |
| E. Photos jour/nuit | non | **Après le lancement** (noté dans `docs/design/direction.md`, décision 8). |
| F. Point du logo | deux essais | **Essai 2 retenu par Fallou**, posé sur les points du héros de l'accueil : point rond qui se remplit en 5 s, en orange plein `#F05A1A` sans dégradé ni halo (le dégradé reste réservé à « Vendre mes billets ») ; essai 1 (repère des titres de section) retiré de la vitrine, où l'essai 2 reste montré comme maquette du choix fait. |
| G. Wolof | « Dalal ak jàmm » une fois | **Retirée avec l'accroche** (nouvelle direction : aucun texte de présentation sur l'accueil) ; le mot n'apparaît plus dans la page (vérifié par test des sections retirées) ; jamais « ñu dem » ni rien d'approchant. |

### Restes de la 2b (décision 8)

| Reste | État |
| --- | --- |
| D10 — une seule image de carte | **Fait** : `CardImage` (`sizes` obligatoire, variante `span`, badges posés dessus, pas de fondu sur l'image prioritaire) pour les cartes de salle et d'établissement, plats du jour et plats trouvés, produits, prestataires, lieux de la carte, vignettes de billet et de réservation, événements du partenaire, recherche instantanée (vignette servie à 48 px au lieu de l'affiche entière), page publique, et listes partenaire des salles et des établissements (restes 2b, décembre : photos du stockage du projet servies par `next/image`, `sizes` borné 224 px). **Gardés en `<img>`, avec raison** : écrans de modération de l'administration (doivent montrer n'importe quelle adresse) ; en-tête de la carte d'un restaurant (image prioritaire du premier écran) ; héros partenaire (déjà borné à 1 200 px, plus bas flouterait les écrans 3x) ; affiches d'événement (famille `EventCard`) ; aperçus d'éditeur (adresses `blob:`) ; galerie et visionneuse des salles (service fermé au lancement). Non fait (après lancement) : petite image floue d'attente pour les salles et produits (le serveur devrait lire chaque image). |
| D18 — squelettes | **Fait** pour Explorer, fiche événement (haut immersif), Mes réservations de salles et de tables (nouveau `ReservationRowSkeleton`), Mes favoris, administration (KPI compacts) ; fiche salle vérifiée conforme. **Restes 2b audités (décembre)** : les 43 `loading.tsx` passés en revue — squelettes dédiés de leurs lots (salles, tables, éditeurs, planning, livreur…) ou blocs déjà à la forme de leur page ; seuls alignements : tableau de bord partenaire et espace partenaire passés de `StatCardSkeleton` à `KpiCardSkeleton` (la page rend des `KpiCard`). |
| D16 — étapes | **Fait** : `Stepper` partagé (nom de liste, légende sur téléphone) pour les campagnes de l'administration et des partenaires et les deux inscriptions ; pastilles du formulaire d'événement au même dessin (32 px, bordure fine). Le formulaire d'événement garde ses états « à corriger », son retour libre et l'icône de « Vérifier » (validation étape par étape propre à ce formulaire). Le logo des pages d'accès est gardé (convention des sept écrans d'accès) ; le bouton tient déjà sur une ligne. |
| D20 — livreur | **Fait** : état en badge (plus par la bordure), « À encaisser » en valeur forte à droite, pas de pied de page public sous la tournée. |
| D5 — affiche paysage | **Fait** : cadre à son format, lu dans l'en-tête de la petite image floutée (borné à 2:1, jamais rognée), `sizes` adapté. Écart : le squelette de la fiche reste en 4:5, une navigation vers une affiche paysage saute donc à l'arrivée (la forme n'est pas connue avant). |
| D6 — Mes billets | **Non fait (après lancement)** : rangée d'actions et fondu de la carte suivante, à traiter avec la piste « réduire la partie hydratée de /tickets » (voir Mesures) — la mesure de Mes billets reste fragile (médianes 85-92 selon les runs) et ce lot ne doit pas la dégrader. |
| D8 — recherche compacte des salles | **Non fait (après lancement)** : service des salles fermé au lancement. |
| D11 — en-tête | **Fait en 2a** (cercles, un seul compteur). Le nom du logo ne tient pas à 390 px avec cinq cibles de 44 px : le monogramme est gardé. |
| D13 — icônes des notifications | **Fait** : une icône par sujet (salle, table, transfert, avis, parrainage), table partagée par la cloche et la page Notifications (`components/notifications/notification-icons.ts`). |
| D14 — tableau de bord partenaire | **Fait** : « Scanner des billets », seule action primaire, pleine largeur et en tête sur téléphone ; la feuille produit et « Ajouter une activité » étaient conformes depuis la 2a. |
| D17 — galerie des salles | **Non fait (après lancement)** : service fermé ; le mur de photos a sa propre fenêtre ; les galeries de l'administration restent en `<img>` pour la modération. |
| KPI de l'administration | **Fait** : variante `compact` de `KpiCard` (tableau de bord, notifications, parrainage de l'administration) et squelette assorti. |

### Correctifs trouvés en route

- **Photos de l'accueil refusées sans session** : le middleware renvoyait vers `/login` chaque fichier de
  `public/accueil/` (trouvé par `tests/audit/cvcb-4-images.test.ts`, T5). Préfixe public `/accueil/` ajouté ; aucune
  page ni route dessous (`app/_accueil` est privé) ; chemins détournés vérifiés par `design2c-accueil`.
- **Accessibilité** : la zone d'annonce du bandeau a son propre attribut (`data-ev-say`), distinct des badges « En
  cours » ; la navigation des portes s'appelle « Portes d'entrée » ; numéro d'étape de « Comment ça marche » en
  `<small>` (taille de légende permise, contrat Q).
- **Fondu des images** : la règle `img[data-ev-fade]` coupait la transition du zoom des cartes, et celle des
  cartes-photos coupait leur fondu ; les deux portent maintenant opacité et transformation.

## Tests

Nouvelle suite : `tests/schema/design2c-accueil.test.ts` (38 contrôles sans base).

### Tests modifiés (ancienne → nouvelle valeur)

| Fichier | Ancienne valeur | Nouvelle valeur | Raison |
| --- | --- | --- | --- |
| `tests/schema/accueil-b.test.ts` | `exploreHref({ quand: 'soir' })` et `'weekend'` attendus dans `HomeDoors` | attendus dans `app/page.tsx` | « Ce soir » / « Ce week-end » ne sont plus des tuiles des portes mais des rangées de la page |
| `tests/schema/l12e2-plats-du-jour.test.ts` | `HomeDoors` rendu avec `tonight`, `weekend` | sans ces propriétés | même raison |
| `tests/schema/l12e2-plats-du-jour.test.ts` | `aria-label="Restaurants, 12 plats du jour aujourd’hui"` (et « 1 plat ») | `aria-label="Restaurants et tables, …"` | nom de la porte décidé par Fallou |
| `tests/schema/l12e2-plats-du-jour.test.ts` | `<Image src={dish.image} alt="" fill sizes={DISH_SIZES} loading="lazy"` | `<CardImage as="span" src={dish.image} alt="" sizes={DISH_SIZES}` | D10 (différé par défaut, jamais prioritaire, contrôle `priority` absent gardé) |
| `tests/parcours/decouverte-ecrans.test.ts` | `exploreHref({ categorie:` attendu dans `app/page.tsx` | `<CategoryRow ` dans la page et `exploreHref({ categorie:` dans `app/_accueil/CategoryRow.tsx` | rangées « Par catégorie » retirées, les cartes-photos portent le lien |
| `tests/schema/design1b-chargement.test.ts` | liens `<Link>`/`<Form>` cherchés dans `app/page.tsx` seul | dans la page, `PhotoCard` et `app/_accueil/*.tsx` | attente élargie : les liens sont dans les composants de l'accueil |
| `e2e/lot12e2.responsive.spec.ts` (lignes 117 et 149) | lien `Restaurants, ${pillText} aujourd’hui` et `/^Restaurants, \d+ plats? du jour aujourd’hui$/` | `Restaurants et tables, …` (mêmes formes) | nom de la porte décidé par Fallou (pendant e2e du changement de `l12e2-plats-du-jour`) |
| `tests/schema/design1b-fiche.test.ts` | `/sizes=\{POSTER_SIZES\}/` | `/sizes=\{landscape \? POSTER_SIZES_LANDSCAPE : POSTER_SIZES\}/` | D5 : l'affiche paysage a ses propres tailles (cadre à son format) ; vu au run complet 1194 |
| `tests/helpers/design-files.ts` | — | + `PhotoCard`, `HapticTouch`, `VisitorsOnly`, `InstallOffer` | nouveaux fichiers soumis aux règles du design |
| `tests/audit/cvf2b-6-deconnexion.test.ts` | — | + `lib/pwa/install-offer.ts`, `components/pwa/InstallOffer.tsx` (`compte: false`, `purge: null`) | mémoire de l'installation sur l'appareil, sans donnée du compte (comme le thème) |

`docs/recette-billetterie.md` ne change que trois numéros de ligne cités (`decouverte-ecrans.test.ts:329/343/350` →
`332/346/353`), décalés par la modification ci-dessus.

### Échecs locaux sans rapport avec le lot

Passage local de toutes les suites `tests/schema`, `tests/audit`, `tests/audit-auth` (sans base) : chaque échec restant
vient de l'absence de base locale, sauf `carte-b3-ecrans` (fins de ligne CRLF de la copie Windows), `lot13-0-bornes` et
`cv13-0-trous` (migrations en CRLF dans la copie locale, délai dépassé) ; la branche ne touche aucune migration. La CI
(LF, base) les juge.

## Captures avant / après

Fichiers dans `docs/design/captures/` (copies des captures CI, licences et crédits-inchangés) :

- **Avant** : `accueil__390__sombre.jpg` — maquette de direction de l'ancien accueil (phase direction, données
  fictives, déjà au dépôt). Les captures réelles du run complet 1184 ne sont pas publiées en fichiers dans
  `ci-results` (vérifié le 15/12 : ni dossier `captures/` ni `captures-responsive/` à la racine du run) ; la maquette
  est la référence « avant » disponible.
- **Après, sans mise en avant** : `apres-accueil-mobile.png` (390 px, sombre, run 1205 — CLS mesuré 0,000) et
  `apres-accueil-ordinateur.png` (1440 px, sombre, run 1200), plus `apres-accueil-360-clair.jpg` et
  `apres-accueil-ordinateur-clair.jpg` (clair, run 1205 ; la CI ne capture pas l'accueil en clair à 390 px —
  `captures.spec` ne retient que le sombre en job rapide, les captures claires du job responsive sont à 360 et
  1440 px) — nouvel accueil **avant le dernier ajustement** : en-tête compact (loupe, ville, cloche, compte encore
  présents sur ces captures des runs 1200/1205), portes en cartes-photos (**sans mise en avant** : le seed de
  capture n'a aucune promotion active, donc ni héros ni « À la une »). Le nouvel ordre (catégories en tête sans mise
  en avant, plus de ville, thème dans l'en-tête) est celui du run complet n° 5.
- **Après, avec mise en avant** (décision de Fallou : la version de la pub, à comparer à la maquette Stitch avant la
  fusion) : spec dédiée `e2e/lot2c-mise-en-avant.responsive.spec.ts` — 7 mises en avant actives semées pour la spec,
  héros + « À la une » sans doublon prouvés au navigateur. Copies au dépôt (run complet n° 5, 1206) :
  `lot2c-mise-en-avant-accueil__390__sombre.jpg`, `lot2c-mise-en-avant-accueil__360__clair.jpg`,
  `lot2c-mise-en-avant-accueil__1440__sombre.jpg`, et les variantes « À la une » défilée (`…-a-la-une__…`) — héros
  sponsorisé avec badge, titre, date, lieu, prix et appel à l'action ; aucune carte « À la une » ne reprend une vue
  du héros (prouvé par la spec : titres des vues et liens des cartes disjoints). Envoyées à Fallou avant la demande
  de fusion.
- **Pastille « plats du jour », service ouvert** : `pastille-plats-du-jour-390.jpg` et
  `pastille-plats-du-jour-1440.jpg` (run 1200, spec `lot12e2`, services tables+commandes ouverts, plat semé du
  jour) — pastille corail lisible sur la porte « Restaurants et tables » ; conditions vérifiées au code : porte
  seulement si le service est ouvert, nombre exact des plats montrables du jour, rien si le nombre est incertain,
  blanc sur corail `#D1382A` (jeton `--coral` de `globals.css`, pas une valeur en dur) à 4,87:1.
- **Idée F (point du logo)** : `vitrine-design-composants.png` (haut de `/vitrine-design`, run 1200) ; les deux
  essais vivaient plus bas, dans la section « Accueil » de la vitrine. **Choix de Fallou (16/12) : essai 2 retenu**
  (progression du héros), posé sur les points du héros de l'accueil en orange plein `#F05A1A` sans dégradé ni halo
  (le dégradé reste réservé à « Vendre mes billets ») ; **essai 1 retiré** de la vitrine. L'écran de capture
  `vitrine-accueil` capture la section avec l'essai 2 retenu et vérifie l'absence de l'essai 1
  (`vitrine-accueil__mobile__sombre.png` / `vitrine-accueil__ordinateur__sombre.png` au dépôt, run 1207 — avant le
  retrait de l'essai 1, qui sera recapturée au run suivant).

## Mesures

Comparaison demandée par Fallou : run 1184 (fusion 2b, avant la 2c) contre run 1196 (nouvelle direction, mesure
conclusive hors seuil), mobile, médianes de 5 passages sauf indication. Objectifs : Mes billets ≥ 92, accueil ≥ 90.

| Page | Mesure | Run 1184 | Run 1196 | Run 1197 | Run 1198 (après différés en-tête) |
| --- | --- | --- | --- | --- | --- |
| Mes billets | Score Lighthouse | **93** [95 ; 96 ; 89 ; 87 ; 93] | **85** [80 ; 89 ; 84 ; 85 ; 87] | **90** [84 ; 93 ; 90 ; 85 ; 91] | **91** [92 ; 91 ; 93 ; 91 ; 88] |
| Mes billets | TBT | 303 ms | 584 ms | 394 ms | 369 ms |
| Mes billets | LCP (élément : texte d'en-tête) | 921 ms | 965 ms | 969 ms | 969 ms |
| Mes billets | Poids transféré | 373,8 Ko | 377,6 Ko | 377,6 Ko | 378,3 Ko |
| Mes billets | JS avant le marqueur (1184 seulement, fichier retiré du harnais depuis) | 212 288 octets, 17 fichiers (constant sur 5 passages) | _non publié par le harnais 1196 (profils CPU à la place)_ | | |
| Mes billets | Bootup scripting du plus gros chunk (93794, même hash et même taille aux deux runs) | 889 ms (calibrage ×5,0-5,4) | 1065 ms (calibrage ×6,5-6,9) | | |
| Mes billets | À calibrage constant ×4 (scores/TBT bruts de `calibration.tsv`) | score médian 98, TBT brut médian ~134 ms | score médian 95, TBT brut médian ~204 ms | | |
| Accueil | Score Lighthouse | **94** [91 ; 97 ; 89 ; 94 ; 95] | **89** [87 ; 89 ; 88 ; 92 ; 91] | **96** [97 ; 94 ; 94 ; 96 ; 98] | **97** [98 ; 98 ; 97 ; 95 ; 96] |
| Accueil | TBT | 275 ms | 360 ms | 201 ms | 193 ms |
| Accueil | LCP (élément) | 1,15 s (texte d'accroche) | 2,40 s (photo de la première porte, différée ; aucune mise en avant au seed de mesure) | 1,81 s (photo de la première porte, prioritaire) | 1,81 s (idem) |
| Accueil | Poids transféré | 474,8 Ko | 361,1 Ko | 361,9 Ko | 363,7 Ko |

Lecture (vérifiée dans les JSON Lighthouse et le profil CPU du 1196) :
- Sur « Mes billets », les chunks JS sont **inchangés en taille** (mêmes hash pour les gros chunks ; seul `ui-base`
  change de nom, même taille 22 Ko) : l'en-tête ajouté ne coûte que ~4 Ko de poids transféré. Le profil CPU du 1196
  ne contient **aucun** chunk de recherche ni de modale de ville : ils ne se chargent qu'au toucher, déjà avant ce
  correctif (lanceur différé au premier geste, modale de ville dynamique, récentes lues à l'ouverture seulement).
- La chute 93 → 85 se décompose : à calibrage constant ×4, **−3 points** (TBT brut +~50 %, scripting « unattributable »
  et du document en hausse) ; le reste vient du calibrage du 1196 (machine plus rapide mesurée → ralentissement
  appliqué ×6,5-6,9 contre ×5,0-5,4 au 1184, qui amplifie les longs scripting — le seul tour « valide » du 1196,
  ×5,82, donne 89). Le scripting normalisé ×4 du gros chunk commun est stable (~650-670 ms aux deux runs).
- **Décision de Fallou (15/12)** : Mes billets à **91** (1198) accepté pour ce lot (seuil 90 tenu) — plus aucun run
  lancé pour gagner ce point ; au 1199 la médiane ressort à **92** [91 ; 93 ; 91 ; 93 ; 92], cible atteinte.
  **Piste après lancement** : réduire la partie hydratée de `/tickets` (rendre la liste
  en composant serveur et ne garder en îlots client que les actions/compteurs qui en ont besoin, différer le reste
  au premier geste ou au repos) pour ramener le TBT au niveau du 1184 sans toucher aux seuils.
- Correctifs de différé appliqués après le 1196 (mesurés au 1198, puis confirmés au 1199 : accueil **95**, Mes
  billets **92** [91 ; 93 ; 91 ; 93 ; 92] — cible ≥ 92 atteinte, décision de Fallou de ne plus lancer de run pour
  ce point et de noter en piste ci-dessus la réduction de la partie hydratée de `/tickets` après lancement).
  Au complet n° 4 (1204), Mes billets ressort à **90** [87 ; 90 ; 95 ; 90 ; 91] : le seuil tient, la médiane oscille
  entre 89 et 92 selon les runs et le calibrage — rien ne sera relancé pour ce point :
  constantes de ville de l'en-tête isolées dans `lib/home/city-events.ts` (l'en-tête commun n'importe plus
  `lib/home/city.ts` entier) ; bouton de ville sorti du JS commun (`CityButton` en `next/dynamic`, rendu serveur sur
  l'accueil seul, jamais demandé ailleurs) ; modale de ville déjà différée ; première porte prioritaire seulement
  sans héros (accueil). Résultat 1198 : accueil **97** (objectif ≥ 90 dépassé), Mes billets **91** — seuil 90 atteint,
  objectif ≥ 92 pas encore (passages 88-93, médiane à 1 point ; profil CPU ×4 du 1198 : `ui-base` stable à ~53 ms,
  aucun chunk d'en-tête ajouté au premier affichage de « Mes billets »). À confirmer au run suivant.

## Historique des runs de la 2c

- 1186 rapide (étape 1) : rouge (contrat Q, `text-caption` sur un `span`) → corrigé à l'étape 2.
- 1187 rapide (étape 2) : vert.
- 1188 rapide (étape 3, D10) : annulé par la poussée suivante ; ses suites reprises au 1191.
- 1189 rapide (étape 4, D18) : vert.
- 1190 rapide (étape 5) : vert.
- 1191 rapide (étape 6, photos sans session et suites du 1188) : vert.
- 1192 rapide avec responsive, captures et mesure (étape 7, documentation) : mesure verte (accueil 91, fiche 94, Mes
  billets 91 ; l'élément principal de l'accueil est l'affiche du héros, jamais une carte-photo) ; responsive rouge sur
  un seul défaut : à 320 px, la pastille « 3 plats du jour » chevauchait le titre « Restaurants et tables » (petites
  portes en 4:3, 103 px de haut) → petites portes en 4:5 (étape 8). Affiche du héros sans `fetchpriority="high"`
  (`getImageProps` ne le pose pas seul) → ajouté (étape 8), pour viser 92.
  Le même run avait un second rouge, vu au 1193 : `e2e/lot12e2.responsive.spec.ts` cherchait encore la porte
  « Restaurants, 3 plats du jour aujourd’hui ».
- 1193 rapide avec responsive, captures et mesure (étape 8) : contrôle responsive sans aucun défaut (254 résultats) ;
  mesure : **accueil 93** (cible 92 atteinte), fiche 94, **Mes billets 92** ; seul rouge : le test e2e des plats du
  jour sur l'ancien nom de la porte → attente mise à jour (étape 9).
- 1194 complet n° 1 (ancien accueil, `51a42e87c1`) : **rouge** — responsive vert (254 résultats, 0 défaut),
  construction/budgets/seed/e2e verts ; deux suites en échec, régressions 2c corrigées à 23:10 (design1b-fiche,
  design1c-administration — recopies `lot13-0-bornes` PASS, ses ✖ sont des simulations volontaires) et mesure mobile
  faussée (machine CI trop rapide, ×7 hors plage : accueil médiane 87 non concluante, LCP 1,96 s, CLS 0,000).
  Détail en tête de rapport (section nouvelle direction).
- **1194 complet (étape 9), runs complets 1/4 : rouge.** Suites : 742 sur 744 vertes, argent comprises ; deux rouges
  venus des étapes 3 à 5 : `design1b-fiche` attendait encore `sizes={POSTER_SIZES}` sur la fiche (D5 donne des tailles
  propres à l'affiche paysage → attente mise à jour, ligne ci-dessus) et `design1c-administration` refusait l'arrondi
  `rounded-2xl` écrit dans `app/admin/loading.tsx` (squelette des KPI compacts) → le squelette réutilise
  `KpiCardSkeleton compact` (même forme exacte). Construction, budgets JS, e2e (795 réussis) et responsive (344
  réussis) verts. Mesure : **faussée** (machine de la CI hors de la plage du téléphone de référence après 3 tentatives ;
  accueil 87, fiche 90, Mes billets 84 non concluants) → relancée seule en run rapide (`ci-perf`), comme décidé par
  Fallou. Le contrôle des lots (`controle_lots=echec`) ne fait que reprendre les deux suites rouges (744 attendues, 744
  exécutées).
- 1195 rapide (nouvelle direction, `6fc43cf48d`) : **rouge de construction** — erreurs de type dans le nouveau test
  des mises en avant (casts `never[]`) et mauvais chemin de suite dans le trailer (`stock-public-9ter` est dans
  `tests/parcours/`, pas `tests/schema/`). Corrigé en `dc0082dd07`.
- 1196 rapide + responsive/captures/perf (`dc0082dd07`) : **rouge** — rapide vert sauf inventaire DTO
  (`partnerSlug`) ; responsive sans défaut bloquant mais arrêts accueil (h1 absent) et échecs e2e `lot12e2`/`carte-b`
  sur les anciennes sections ; mesure conclusive **hors seuil** (accueil 89, Mes billets 85).
- 1197 rapide + responsive/captures/perf (`362f0d3ca5`) : **rouge** — rapide et mesure verts (accueil 96, Mes billets
  90) ; responsive : 3 défauts bloquants à 320 px (segmenté qui déborde, boutons de ville doublés par les variantes
  `max-*` non générées) et captures `accueil-ville`/`dernieres-places`/`recherche-*`.
- 1198 rapide + responsive/captures/perf (`d0c449dcfc`) : **rouge** — rapide et mesure verts (accueil **97**, Mes
  billets **91**) ; responsive : 2 défauts à 320 px (352 px, bouton de ville visible par la variante `max-xs` non
  générée) et captures `accueil-ville`/`dernieres-places`.
- 1199 rapide + responsive/captures/perf (`0949e10521`) : **rouge sur une seule spec** — rapide, captures et mesure
  verts (accueil **95**, fiche 92, Mes billets **92** — cible atteinte) ; contrôles responsive 256 résultats,
  **0 défaut bloquant** ; seul échec e2e : `lot12c` (collision de nom « Chercher » entre le bouton Rechercher de
  l'administration et la loupe de l'en-tête → libellé « Ouvrir la recherche »). Détail en tête de rapport.
- 1200 rapide + responsive/captures (`a4648eaea7`) : **vert** — rapide, contrôles responsive 256 résultats
  0 défaut, captures verts (dont la pastille service ouvert du spec `lot12e2`).
- 1205 rapide + responsive/captures/perf (`8b824f9988`) : **rapide, responsive et captures verts** ; mesure
  **faussée** par la machine (3 tentatives hors plage, non concluante) mais CLS mesuré de l'accueil à **0,000**
  sur les 5 passages — le correctif de fallback du bouton de ville est confirmé ; Mes billets 84 dans cette
  mesure faussée (non concluant, point clos par décision de Fallou).
- 1206 complet n° 5 (`969c6b7bea`, dernier ajustement) : **rouge sur quatre points, tous corrigés dans le commit
  suivant (confirmation en rapide, budget des complets épuisé à 5/5)** — (1) deux suites, un sous-test chacune :
  `decouverte-ecrans` attendait encore `<FeaturedList events={sponsored} places={places}>` et `lfin-finitions` le
  `<CategoryRow>` sans `firstPriority` (attentes recalées sur les nouvelles props, même force) ; (2) responsive :
  contrôles **256 résultats, 0 défaut bloquant** (l'en-tête tient dès 320 px), captures et e2e **verts** (index des
  captures : 799 entrées, 0 échec — dont le nouvel écran `vitrine-accueil` et la spec dédiée `lot2c-mise-en-avant`,
  captures avec héros en sombre 390 / clair 360 / sombre 1440 au dépôt), mais `theme-animation` rouge dès le premier
  essai : la variante arbitraire `min-[360px]:flex` n'est pas générée avec le palier brut « paysage »
  (`tailwind.config.ts:32-33`) — bouton clair/sombre invisible à 390 px, vérifié aux captures ; palier configuré
  `p360` (360 px) ajouté, même seuil ; (3) mesure **conclusive** (tentative valide, calibrage ×3,3 à ×3,7) :
  accueil score **92** mais LCP médian **2,76 s** hors seuil (< 2,50 s) — l'élément LCP est la première porte pleine
  largeur (`sizes` 100vw, chargée en différé), plus grande image du premier écran devant les catégories :
  priorité restaurée sur la première porte sans mise en avant (en plus de la première catégorie) ; CLS Lighthouse
  0,038 et CLS mesuré 0,000 **verts** ; fiche 90 verte ; Mes billets **89** hors seuil (médiane historique
  85-92, point clos par décision de Fallou — aucune chasse à ce point) ; toucher vert (120 ms).
- 1207 rapide + responsive/captures/perf (`ca631901a7`, confirmation des correctifs du 1206) : **rapide et mesure
  verts, responsive rouge sur un seul défaut** — mesure **conclusive verte partout** : accueil **94** (LCP médian
  **2,17 s**, porte prioritaire `fetchpriority="high"` confirmée à l'élément LCP), fiche 92, **Mes billets 92**
  (≥ 90 : la condition de Fallou est tenue sur mesure concluante, la piste « réduire la partie hydratée de
  /tickets » n'a pas à être ouverte avant la fusion) ; `theme-animation` vert sur les 4 essais (le palier `p360`
  génère bien la variante) ; `lot2c-mise-en-avant` vert ; captures sombres vertes (dont `vitrine-accueil`, idée F,
  envoyée à Fallou). Seul défaut : `org-portefeuille` (clair) à **1024 px** — le thème visible dans l'en-tête dès
  `p360` comprimait le champ de recherche à 34 px (« Rechercher un événement. ») au palier `lg` : bouton d'en-tête
  désormais masqué dès `lg` (sur ordinateur, le thème reste dans le menu du compte, comportement d'avant le lot).
  Retouche Fallou sur les captures du 1206 incluse ici : texte imprimé sur l'affiche transparaissant dans le fondu
  du panneau texte du héros sur ordinateur (« 10:00 » au milieu) — panneau `lg:w-[60%]`, fondu raccourci à 3,5 rem
  (`globals.css`) ; capture 390 clair ajoutée à la spec dédiée. Confirmation en rapide (1208), complets épuisés 5/5.
- 1208 rapide + responsive/captures/perf (`426a79fef3`) : **rapide et mesure verts, responsive rouge sur le même
  seul défaut** — mesure **conclusive verte** : accueil **94** (LCP 1,81 s), fiche 93, **Mes billets 90** (≥ 90,
  médiane [85 ; 91 ; 89 ; 90 ; 91]) ; `theme-animation` et `lot2c-mise-en-avant` verts (la capture 390 clair existe).
  Le défaut `org-portefeuille` à 1024 px persiste (champ de recherche à 34 px) : la capture d'échec du run montre
  le bouton de thème **encore visible à 1024 px** — le bloc `p360:` étant émis après `lg:` dans le CSS généré,
  `lg:hidden` perdait contre `p360:flex`. Correctif du commit suivant : règle explicite
  `@media (min-width: 1024px) { .ev-header-theme { display: none !important } }` (indépendante de l'ordre
  d'émission), vérifiée au run suivant. Idée F tranchée par Fallou entre-temps : **essai 2 retenu** (points ronds du
  héros, orange plein `#F05A1A` sans dégradé ni halo — le dégradé reste réservé à « Vendre mes billets »), posé sur
  le héros dans ce même commit ; essai 1 retiré de la vitrine.
- 1209 rapide + responsive/captures/perf (`85f3f2bc3d`, idée F + correctif d'en-tête) : **responsive et captures
  verts** (le défaut `org-portefeuille` à 1024 px a disparu — la règle `.ev-header-theme` fonctionne ;
  `lot2c-mise-en-avant` vert avec les points essai 2 orange plein, capture 1440 sans le « 10:00 » lisible) ;
  rapide vert ; mesure **conclusive** (tentative 1 valide) : accueil **95** (LCP 1,96 s, CLS 0,000 mesuré), fiche
  92, **Mes billets 88 < 90 hors seuil** ([82 ; 90 ; 93 ; 86 ; 88]). Selon la règle de Fallou (concluant < 90 =
  piste hydratation avant la fusion, chiffrée avant de commencer ; la relance perf unique ne vaut que pour le
  faussé) : **travaux arrêtés avant la piste** — chiffrage transmis à Fallou (audit local de `TicketsView`
  (660 lignes, `'use client'`) sans run préalable — base déjà établie aux 1207/1208/1209 : 92/90/88, variance ±3
  à code constant ; piste estimée à 2-3 runs rapides : 1 mesure intermédiaire + 1 confirmation, +1 de
  marge/preuve vu le bruit) et **go de Fallou attendu avant tout code** sur `/tickets`. Fusion donc en attente :
  piste faite + mesure concluante ≥ 90 + captures validées + feu vert explicite.
- **Décision de Fallou (16/12) : pas de refonte de `/tickets` avant la fusion** (trop risqué à deux semaines du
  lancement ; la piste « îlots serveur » est notée pour après le lancement). À la place, correction de la
  régression de la 2c dans l'en-tête et la mise en page communes — comparaison chiffrée main/branche sur
  `/tickets` : budget JS de la route **206 148 o gzip (1184, main) → 206 541 o (1209, branche)**, soit +393 o ;
  CSS 21,8 → 22,9 Ko ; aucun nouveau chunk eager (lanceur de recherche déjà différé au premier geste sur main
  comme sur la branche, `PushMenu` déjà différé à la première ouverture, thème déjà présent dans l'en-tête sur
  main). Ajouts eager de la branche au premier affichage de `/tickets` : la loupe d'en-tête (bouton statique,
  aucun JS propre), le script de tête d'installation (~380 o, absent de main) et l'InstallOffer différée au repos
  (`pageSettled`, chunk dynamique — elle n'existe pas sur main). Correctifs sans toucher au code des billets :
  enregistrement du script d'installation différé à `load` ; le reste est déjà au geste ou au repos comme sur
  main. Budget : **2 runs rapides avec mesure au plus** ; condition de fusion : **deux mesures concluantes de
  suite ≥ 90 sur Mes billets** (et accueil ≥ 90) ; sinon arrêt et chiffres transmis. La couture du héros est
  couverte entièrement dans le même commit (panneau `lg:w-[64%]`, fondu 2,5 rem — captures du run à l'appui).
- 1210 rapide + responsive/captures/perf (`54799076c3`, correctif de régression + couture couverte) : **responsive
  et captures verts** (capture 1440 de la spec dédiée : couture entièrement couverte, plus aucun fragment de
  lettres de l'affiche dans le dégradé) ; rapide vert ; mesure **conclusive** (tentative 1 valide) : accueil
  **98** (LCP 1,81 s, CLS 0,000 mesuré), fiche **97**, **Mes billets 89 < 90** ([89 ; 89 ; 93 ; 95 ; 85]) — premier
  des deux runs budgétés par Fallou ; la paire « deux concluantes ≥ 90 de suite » ne peut plus être obtenue
  dans le budget restant (un seul run), le second sert donc de re-mesure chiffrée pour sa décision, après
  laquelle les travaux s'arrêtent comme convenu. Toucher signalé hors seuil sur la validité des passages
  (6 touchers, 64/72 ms sur les mesures rendues — aucun dépassement des 200 ms).
- 1211 rapide + responsive/captures/perf (`86eea72f54`, re-mesure budgétée n° 2) : **responsive et captures
  verts** ; mesure **FAUSSÉE** (3 tentatives hors plage de calibrage, non concluante — le verdict du run le dit
  lui-même : « ce n'est pas un défaut des pages ») : accueil 92 indicatif (LCP 1,81 s), fiche 93 indicatif,
  Mes billets **82 faussé** ([87 ; 82 ; 81 ; 79 ; 91], à ne pas lire comme un score). **Budget Mes billets de
  Fallou épuisé (2 runs)** : 1210 concluant 89, 1211 faussée — la paire « deux concluantes ≥ 90 de suite » n'est
  pas obtenue ; travaux Mes billets arrêtés, chiffres transmis à Fallou pour décision (aucune relance sans son
  accord). Reste la piste notée pour après le lancement : îlots serveur de `/tickets` (aucune refonte avant la
  fusion, décision de Fallou).
- 1213 rapide + responsive/captures (`5a482fb154`) : suites citées vertes, **responsive rouge sur la spec
  dédiée** — l'assertion du bouton mesure **803 > 764** : la marge `-mt-16` était **sans effet**, la règle
  `space-y-12` (spécificité supérieure) surchargeait sa marge. D'où la correction **à la source** décidée par
  Fallou au commit suivant (h1 masqué hors du conteneur `space-y`, **aucune marge négative**) et la zone
  d'affiche à `42svh`. Captures de ce run non retenues (version abandonnée).
- 1214 rapide + responsive/captures (`de890258b6`, correction à la source) : **vert** — responsive et suites
  citées verts, aucune mesure perf (budget Mes billets épuisé, décision ci-dessus). Captures 390 du héros
  corrigé (paysage et verticale, sombre et clair) **validées par Fallou** : plus d'espace sous l'en-tête
  (marge normale, aucune valeur négative), affiche entière contenue sur fond flou, bouton « Réserver un
  billet » entièrement visible au-dessus de la barre du bas (bas du bouton mesuré à ~684 px sur 844, seuil
  asserté ≤ 764). **Fusion squash de `design/accueil` dans `main` effectuée le 16/12** sur son feu vert
  explicite ; le run complet de `main` après fusion est le contrôle. Worktree supprimé après fusion.
  **Décision de Fallou (16/12) : la condition « deux ≥ 90 de suite » est levée pour la fusion de la 2c**
  (variance ±3 à code constant : 92/90/88/89 concluant aux runs 1207-1210) ; **le seuil de 90 dans la CI ne
  change pas** — `main` peut donc sortir de façon intermittente à **88-89 sur Mes billets jusqu'au lot suivant**
  (« Mes billets en îlots serveur »). Fusion squash autorisée dès le 1212 vert (captures + responsive) et les
  captures 390 du héros validées par Fallou ; suppression du worktree et SHA de `main` transmis après fusion.
- **Héros téléphone restructuré (décisions de Fallou, captures du run suivant)** : sur téléphone/tablette,
  l'affiche est montrée **entière, contenue à son format sur un fond flou de la même affiche** (jamais rognée,
  aucune lettre coupée), zone bornée à `42svh` pour garder le bouton « Réserver un billet » visible sans
  défiler à 390 × 844, panneau texte (date, lieu, titre, prix, appel) **en dessous** sur la couleur pleine ;
  espace vide entre l'en-tête et le héros supprimé **à la source** (décision de Fallou, aucune marge
  négative) : le h1 masqué, premier enfant du conteneur `space-y`, lui donnait sa marge de 48/64 px — il est
  sorti du conteneur, comme les îlots sans rendu, et le héros redevient le premier enfant (marge normale du
  conteneur de page) ; la capture 1212 montrait le bouton passant sous la barre du bas, la spec assert e
  désormais le CTA au-dessus d'elle (≤ hauteur d'écran − 80) ;
  ordinateur inchangé (couverture + couture couverte). Même règle pour les cartes « À la une » (contenues
  partout). Fond flou : `posterBlur` existant (~24 px, data WebP) remonté dans le DTO du catalogue — jamais de
  seconde copie en grand (repli : la même image déjà chargée, mêmes tailles). Vérifié par la spec dédiée :
  affiches paysage **et** verticale alternées, object-fit contenu asserté, hauteur de zone et visibilité du
  bouton sans défilement assertées à 390 px.
- 1202 rapide + responsive/captures (`5baa42dca4`) : **vert** — les 7 suites du complet n° 2 corrigées et
  re-vérifiées par la CI, responsive toujours à 0 défaut.
- 1203 complet n° 3 (`aecc7e7e2e`) : **rouge sur la mesure seule** — tests (4 jobs), responsive, qualité, e2e
  verts à une exception près : le marqueur d'affichage utile de `perf.spec` pointait sur la section « À la une »
  (absente sans mises en avant au seed de mesure) ; Mes billets 89 (médiane des runs 85-92, point clos).
- 1204 complet n° 4 (`2a5f77b541`) : **rouge sur la mesure seule** — tests, responsive, e2e (marqueur corrigé) et
  qualité verts ; verdict perf sur deux points : CLS **mesuré** de l'accueil à 0,480 constant (le montage différé
  du bouton de ville décalait l'en-tête — fallback à géométrie égale ajouté ensuite) et timeouts répétés du tap
  « puce de filtre » d'Explorer dans la mesure toucher (intermittents aux runs 1196/1198/1204 ; **réglé le 16/12**, défaut de l'outil de
  mesure : `docs/mes-billets-rapide-rapport.md` § 9). Scores : accueil
  **94**, fiche 94, Mes billets **90** (seuil tenu). Budget des runs complets épuisé (4/4) : la confirmation du
  correctif CLS se joue en rapide avec mesure, pas en complet supplémentaire.
- 1201 complet n° 2 (`d0485850e3`) : **rouge** — responsive **vert** (256 résultats, 0 défaut) ; 7 suites en échec
  dans les jobs tests (toutes des suites non relancées en rapide depuis la nouvelle direction : îlot temps réel
  retiré de la page, formulations d'étapes déménagées dans `HowItWorks`, mention « Sponsorisé » déplacée vers les
  cartes, `next/dynamic` dans l'en-tête commun, exception ville écrite dans la confidentialité versionnée,
  citations de la recette décalées) ; e2e vert sauf la mesure « Mes billets » 89 hors seuil (médiane des runs
  85/90/91/92/89 — point clos par décision de Fallou, piste notée). Correctifs ci-dessus, re-vérifiés en ciblé.

## Pour la fusion

- Fusion seulement avec le feu vert de Fallou ; le manifeste des migrations ne change pas (aucune migration).
- Après la fusion : worktree `event-village-design` supprimé.
