# Correctif « badge En cours » — rapport

Branche `correctif/badge-en-cours`, partie de main `555a432ed9`, mise à jour avec main `df6d8e0e17` (Mouvement et retours). **Non fusionnée : attend le feu vert de Fallou.**

## 1. La cause

Ni la date ni le fuseau : le calcul était juste. La carte est envoyée avec le badge caché (attribut `hidden`), mais sa classe de mise en forme `inline-flex` passait après la règle `[hidden] { display: none }` de Tailwind, à égalité de priorité : **le badge restait donc visible en permanence, sur toutes les cartes**.

## 2. Ce qui change

| Où | Avant | Maintenant |
|---|---|---|
| Explorer et favoris (`components/events/EventCard.tsx`, une classe ajoutée) | « En cours » sur toutes les cartes | Seulement entre le début et la fin |
| Page publique d'un organisateur, `/p/<nom>` (`app/p/[nom]/page.tsx`) | Même défaut, et rien ne calculait l'heure sur cette page | Même calcul qu'Explorer ; la carte y gagne aussi « Commence dans… » et « Ce soir » |
| Mes favoris (`app/profile/favoris/page.tsx`) | Un événement suspendu, annulé ou terminé pouvait afficher « En cours », « Commence dans… » ou « Dernières places » | Rien de tout cela, comme sur la fiche ; son état reste écrit sous la carte |
| Accueil (`lib/events/catalog-home.ts`) | La règle y était recopiée | Appelle la règle commune ; aucun changement à l'écran |

Rien dans le paiement, aucune migration.

## 3. La règle

Elle existait déjà et n'a pas changé : `isLiveAt`, dans `lib/events/live-status.ts`. En cours du début (compris) à la fin (exclue), heure de Dakar (UTC+0), calculée sur le téléphone. Cartes et fiche l'utilisent.

Sans heure de fin, la règle en place est celle de la base (`public.event_end_at`, recopiée dans `lib/events/event-end.ts`), la même que pour la vente et le contrôle des billets :

- aucune date de fin : **6 heures après le début** ;
- une date de fin sans heure : ce jour-là à **23:59**.

Deux écrans gardent leur propre calcul, parce qu'ils font aussi un compte à rebours : `lib/events/countdown.ts` et Mes billets (`components/tickets/wallet.ts`). Un test vérifie qu'ils répondent comme la règle commune dans les 19 cas.

## 4. Les autres badges de la carte

| Badge | Constat |
|---|---|
| « Complet », « Dernières places » | Justes ; corrigés seulement dans Mes favoris, pour un événement qui n'est plus publié |
| « Bientôt en vente », « Vente sur place uniquement », « Vente en ligne terminée » | Justes, calculés par le serveur |
| « Commence dans… » | Juste ; même correction dans Mes favoris |
| « Ce soir », « Aujourd'hui », « Demain » | Justes |
| « À la une », « Sponsorisé » | Justes, sans lien avec l'heure |
| « Terminé » | N'existe pas sur la carte : un événement fini sort du catalogue |

Les cartes de l'accueil et la recherche de l'en-tête n'affichent pas « En cours ».

## 5. Tests

- `tests/schema/badge-en-cours.test.ts`, 23 tests : à venir, juste avant et juste après le début, en cours, juste avant et après la fin, terminé, sans heure de fin, plusieurs jours. Il vérifie aussi le CSS produit et refuse tout futur élément caché qui retomberait dans le même piège, dans toute l'application.
- `e2e/badge-en-cours.responsive.spec.ts` : trois événements neufs (en cours, dans trois jours, sur trois jours). Contrôle dans Explorer à 390 et 1 440 px, sur la première page complète d'Explorer, sur la page de l'organisateur et sur les fiches. Page laissée ouverte, le badge apparaît bien à l'heure du début.

Aucun test retiré ni adapté, aucun seuil baissé, aucun budget JS relevé.

## 6. Runs

Budget : 1 complet, 3 rapides. **Utilisés : complets 1/1, rapides 2/3.**

| Run | Type | Résultat |
|---|---|---|
| 1242 | rapide 1/3, tests sans le correctif | Rouge voulu : « En cours » visible sur la soirée à venir. Les 350 autres tests d'affichage sont verts |
| 1244 | rapide 2/3, avec le correctif et main à jour | **Vert.** 54 suites sur 54 ; affichage : 361 verts, 20 sautés |
| RUN_COMPLET | complet 1/1 | RESULTAT_COMPLET |

## 7. Captures

| | Avant | Après |
|---|---|---|
| Téléphone | ![Avant, téléphone](captures-badge-en-cours/avant-390.jpg) | ![Après, téléphone](captures-badge-en-cours/apres-390__clair.jpg) |
| Ordinateur | ![Avant, ordinateur](captures-badge-en-cours/avant-1440.jpg) | ![Après, ordinateur](captures-badge-en-cours/apres-1440__clair.jpg) |

Avant, sur ordinateur (run 1237), la quatrième carte dit à la fois « En cours » et « Commence dans 34 min ». Téléphone en sombre : `captures-badge-en-cours/apres-390__sombre.jpg`. Les événements des captures sont fictifs.

## 8. Vu au passage, non touché

`components/events/LiveBadge.tsx` et `app/_accueil/LiveNow.tsx` ne sont plus utilisés par aucune page.
