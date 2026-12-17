# Correctif « badge En cours » — rapport

Branche `correctif/badge-en-cours`, partie de main `555a432ed9`, mise à jour avec main `df6d8e0e17` (Mouvement et retours). **Fusionnée dans main le 17/12/2026 par un commit de fusion sans squash, feu vert de Fallou.**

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

Budget : 1 complet, 3 rapides. **Utilisés avant la fusion : complets 1/1, rapides 2/3.** Le rapide 3/3 vérifie main après la fusion, affichage compris.

| Run | Type | Résultat |
|---|---|---|
| 1242 | rapide 1/3, tests sans le correctif | Rouge voulu : « En cours » visible sur la soirée à venir. Les 350 autres tests d'affichage sont verts |
| 1244 | rapide 2/3, avec le correctif et main à jour | **Vert.** 54 suites sur 54 ; affichage : 361 verts, 20 sautés |
| 1245 | complet 1/1 | **Rouge d'un seul test, hors du correctif** (ci-dessous). 751 suites sur 751 ; affichage : 360 verts, 1 rouge ; captures : 799 vertes ; tous les parcours verts ; budgets JS et mesure mobile tenus |

**Le rouge du run 1245.** `e2e/lot12d.responsive.spec.ts`, ligne 410, thème sombre : sur la page d'administration « Catalogues et services », le test a vu deux fois le lien « Ouvrir les commandes » au chargement.

- Le code de l'application est le même qu'au run 1244, où ce test passe : seuls ce rapport et les captures ont été ajoutés entre les deux. Il passe aussi au run 1242.
- La page n'écrit ce lien qu'une fois et n'utilise aucun fichier touché ici. Le relevé pris juste après l'échec n'en montre plus qu'un.
- Cause probable, non prouvée : la copie du serveur et celle du navigateur présentes un court instant, comme le champ de recherche d'Explorer (`docs/explorer-recherche-rapport.md`). Le test n'a pas été modifié ; il est inscrit à `docs/audit-final-intermittents.md`.

Poids de `/p/[nom]` avec le calcul de l'heure : 184 217 octets pour un budget de 200 991 (179 577 au run 1237, avant le correctif et « Mouvement »).

## 7. Captures

| | Avant | Après |
|---|---|---|
| Téléphone | ![Avant, téléphone](captures-badge-en-cours/avant-390.jpg) | ![Après, téléphone](captures-badge-en-cours/apres-390__clair.jpg) |
| Ordinateur | ![Avant, ordinateur](captures-badge-en-cours/avant-1440.jpg) | ![Après, ordinateur](captures-badge-en-cours/apres-1440__clair.jpg) |

Avant, sur ordinateur (run 1237), la quatrième carte dit à la fois « En cours » et « Commence dans 34 min ». Téléphone en sombre : `captures-badge-en-cours/apres-390__sombre.jpg`. Les événements des captures sont fictifs.

## 8. Vu au passage, non touché

`components/events/LiveBadge.tsx` et `app/_accueil/LiveNow.tsx` ne sont plus utilisés par aucune page.
