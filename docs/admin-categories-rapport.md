# Catégories gérées par le super-administrateur — rapport du lot

Branche `admin/categories`, partie de main `9f00135952`. Rien dans le paiement. Aucun test retiré, aucun seuil baissé, aucun
budget JS relevé.

**Runs complets : 3 pour un budget de 2 · rapides : 5/6** (le troisième autorisé par Fallou le 17/12 : corriger jusqu'au vert) (détail au § 7).

## 1. Ce qui change

| Où | Avant | Maintenant |
| --- | --- | --- |
| Liste des catégories | quatre, écrites dans le code et dans un type de la base | une table, `event_categories`, gérée sur `/admin/categories` |
| Accueil (ronds) | photos, icônes et couleurs dans le code | lues dans la table ; les quatre d'aujourd'hui sont reprises telles quelles : même page |
| Formulaire de l'organisateur | quatre boutons fixes | les catégories visibles, lues à l'ouverture |
| Explorer, recherche | quatre puces, même vides | seulement les catégories visibles qui ont un événement à venir |
| Fiche, cartes, administration | libellé du code | nom lu dans la table |

Un nouveau type d'événement ne demande plus ni développeur ni migration.

## 2. L'écran « Catégories » (super-administrateur)

- **Liste** : chaque ligne montre le vrai rond de l'accueil, dans l'ordre de l'accueil, et dit en une phrase où la catégorie se voit.
- **Ordre** : glisser la poignée, flèches haut et bas sur la poignée, ou « Monter » et « Descendre ». Enregistré tout seul après le
  dernier geste. Le focus suit la ligne ; la position est annoncée aux lecteurs d'écran.
- **Saisie** : l'aperçu montre le rond entre ses vraies voisines, en clair et en sombre à la fois, et change à chaque frappe, icône,
  couleur ou photo. Sur téléphone il reste en vue pendant la saisie.
- **Photo** : recadrée en carré de 400 px sur le sujet, WebP, 40 Ko au plus. Elle n'est stockée qu'à l'enregistrement ; l'ancienne
  est effacée.
- **Icône** : 42 icônes Lucide, chacune avec un nom français. **Couleur** : 10 teintes, icône blanche à 4,5:1 au moins (calculé par un test).
- **Masquer et supprimer** sont confirmés. Une catégorie utilisée ne se supprime pas : la fenêtre le dit et propose « Masquer plutôt ».
- Chaque écriture demande le mot de passe et le code administrateur de moins de 10 minutes, comme « À la une ».

## 3. Règles tenues par la base

- L'identifiant (« SPORT ») vient du nom à la création et ne change plus jamais, même si la catégorie est renommée.
- Une catégorie par événement, inchangé. Elle reste figée après la première vente.
- Création d'un événement : la catégorie existe et est visible. Modification : même contrôle si elle change ; inchangée, elle est
  gardée même masquée depuis.
- Clé étrangère : aucun événement sans catégorie connue, aucune catégorie utilisée supprimée, même par écriture directe.
- 30 catégories au plus, deux noms identiques refusés, toujours au moins une catégorie visible.
- Une catégorie masquée garde ses événements en ligne ; elle n'est plus proposée, ni en rond, ni en puce.

## 4. Migrations (appliquées sur dev par Fallou le 17/12/2026)

| Fichier | Contenu |
| --- | --- |
| `20270303000001_lcat_categories.sql` | table `public.event_categories`, reprise des quatre catégories, `events.category` en texte avec clé étrangère, six fonctions de gestion et quatre aides internes |
| `20270303000002_lcat_evenements.sql` | recopies de `public.event_create`, `public.event_update` et `public.storage_public_citations` |

- Elles passent **avant** la mise en ligne du code. Le code actuel de main continue de marcher une fois qu'elles sont appliquées.
- Vérification après application, lecture seule : `supabase/hotfix/2026-12-16-categories/03-verification.sql` (17 lignes, toutes « OK »).
- RLS active sans aucune politique ; `service_role` ne fait que lire la table ; toutes les fonctions sont `SECURITY DEFINER`,
  exécutables par `service_role` seulement.
- `events.category` change de type : la table `events` est réécrite et verrouillée le temps de l'opération.
- Le type énuméré `event_category` reste, sans usage : d'anciennes migrations rejouées par les tests le citent.

Entrées de registre (CLAUDE.md § 1 à 3) :

| Registre | Entrée | Fichier |
| --- | --- | --- |
| Recopies | `event_create` : 2 lignes (la variable de catégorie et sa lecture passent du type énuméré au texte) | `20270303000002_lcat_evenements.sql` |
| Recopies | `event_update` : 2 lignes, même raison | `20270303000002_lcat_evenements.sql` |
| Redéfinitions d'argent | `event_update` : contrôle de la catégorie dans la table | `20270303000002_lcat_evenements.sql` |
| Écritures d'argent | `event_update` → `finance_ledger` : écriture existante, recopiée sans changement | `20270303000002_lcat_evenements.sql` |
| Tables classées | `event_categories` : aucun montant | `20270303000001_lcat_categories.sql` |

`storage_public_citations` est recopiée par ajout seul : les photos des catégories comptent comme citées, la purge du stockage ne
les efface pas. Aucun `EXECUTE`, aucun déclencheur, aucun appel d'écrivain ajouté.

## 5. Tests adaptés (ancienne → nouvelle valeur)

| Test | Avant | Maintenant |
| --- | --- | --- |
| `cvcb-2-gardes`, `cvcb-3-base` | catégories de `lib/constants/event-categories.ts` | les mêmes quatre, de `tests/helpers/categories-evenement.ts` (égales à la migration, vérifié) |
| `accueil-v3` · ronds | `homeCategories([{ id, label, total }])`, photos dans le code | `homeCategories([{ category, total }])`, mêmes libellés, nombres et liens attendus |
| `accueil-v3` · sans photo | catégorie inconnue « SPORT » | catégorie « Sport » de la table, sans photo ; même rendu attendu |
| `lfin-finitions` · rangée | `homeSections(catalogue, date)` | `homeSections(catalogue, date, catégories)` ; mêmes résultats attendus |
| `canaux-interface` · lectures de `is_visible` | liste blanche de deux fichiers (catégories de billets) | en plus `lib/events/event-categories.server.ts` : même nom de colonne, autre table |
| `design1b-catalogue` · sections | ordre de la liste fixe | ordre du super-administrateur ; en plus, catégorie masquée absente |
| `design1b-catalogue` · adresse | `categorie=inconnue` ignorée à la lecture | forme illisible ignorée à la lecture ; inconnue ou masquée ignorée une fois la table lue |
| `design1b-mots` | signal interne `EVENT_ZONES_REFUSED` admis dans `20261119000005` | admis aussi dans sa recopie `20270303000002` |
| `design2c-accueil` · recherche | `EVENT_CATEGORIES.map` | lecture de `/api/events/categories` |
| `edition-validation` · catégorie | « SPORT » refusé par le schéma (hors des quatre) | « SPORT » accepté par le schéma ; six formes illisibles refusées ; une catégorie inconnue ou masquée est refusée par la base (`tests/parcours/categories.test.ts`), même message |
| `f2b-type-evenement` · message | « THEATRE » refusé par le schéma | « théâtre » (forme illisible) refusé, même message |
| `f2acv-stockage-cite` · colonnes de photos | douze colonnes lues par la purge | treize, avec `event_categories.photo_url` |
| `f3b-ecrans` · menu | « Partenaires » après « Événements » | « Catégories » entre les deux (super-administrateur) |
| `next16-cache-invalidation` | clé du catalogue `v3` | clé `v4` (le nom de la catégorie est dans le catalogue) |

## 6. Tests nouveaux

- `tests/schema/categories.test.ts` : reprise identique, contrastes, icônes, règles, photo de 40 Ko, plus aucune liste écrite en dur.
- `tests/parcours/categories.test.ts` : droits, création, refus, suppression refusée, ordre, journal, migrations rejouées, reprise
  d'une base d'avant le lot, script de vérification.
- `e2e/categories.responsive.spec.ts` : le parcours « Sport » complet en navigateur, de la création au rond de l'accueil.

## 7. Runs

Budget : 2 complets, 6 rapides.

| Run | Type | Résultat |
| --- | --- | --- |
| 1231 | rapide 1/6 | Rouge. 43 suites citées sur 44 vertes, dont celles du lot, les gardes d'argent, les droits et les migrations rejouées. Rouges : ci-dessous |
| 1232 | rapide 2/6 | Rouge. 4 suites sur 4 vertes ; affichage : 349 verts, 0 défaut de 320 à 1 440 px, page « Catégories » comprise. Seul rouge, le parcours « Sport », étape 1 : repère de test ambigu (« Vert » trouvait aussi « Couverts ») |
| 1233 | rapide 3/6 | **Vert.** 4 suites sur 4 ; affichage : 350 verts, 0 rouge, 20 sautés ; le parcours « Sport » complet passe en 35 s |
| 1234 | complet 1/2 | Rouge. 745 suites sur 749 ; affichage 350 verts ; fumée, terrain, PWA, recette, connexion verts ; budgets JS et mesure mobile tenus. Rouges : ci-dessous |
| 1235 | rapide 4/6 | **Vert.** 6 suites sur 6 ; affichage 350 verts ; captures sombres 424 vertes, page « Catégories » comprise |
| 1236 | complet 2/2 | Rouge d'une suite : 748 sur 749 ; affichage, captures, parcours, budgets JS et mesure mobile verts. `recette-matrice` : `docs/recette-billetterie.md` cite sept tests par numéro de ligne, décalés par les tests adaptés ; numéros remis à jour |
| 1237 | complet 3 (autorisé) | **Vert.** 749 suites sur 749 ; affichage 350 verts ; captures 799 vertes ; tous les parcours ; budgets JS tenus ; mesure mobile 99, 99, 100 |
| main, après la fusion | rapide 5/6 | manifeste, registres, gardes d'argent, catégories, recette |

Run 1231, causes et corrections (aucune dans le code de l'application) :

- `f2acv-stockage-cite` : la nouvelle colonne de photo n'était pas déclarée dans l'inventaire (la purge la lisait déjà) ;
- parcours « Sport » : sa préparation effaçait la saisie récente du mot de passe du super-administrateur, ce qui fermait aussi ses
  autres pages aux tests voisins (15 rouges d'affichage). Elle la vieillit maintenant de 11 minutes.

Entre les runs 1232 et 1233, les captures relues et les étapes administrateur répétées sur la page seule (hors CI, données
fictives) ont montré deux défauts de l'écran, corrigés et gardés par le parcours « Sport » :

- les ronds de la liste étaient rétrécis, avec un anneau cassé (taille ignorée par un élément en ligne) : le parcours vérifie leurs 68 px ;
- dans la fenêtre de saisie, « Retirer », « Masquer » et « Supprimer » enregistraient aussi la saisie en cours : le parcours vérifie
  qu'ouvrir le refus de suppression n'envoie rien.

Captures du run 1233 relues (accueil, Explorer, formulaire, liste ; clair et sombre, 390 et 1 440 px) : « Sport » se place parmi les
ronds sans rien changer aux quatre autres. La phrase de chaque ligne a été retournée (« 12 événements à venir, sur l'accueil ») : sur
téléphone, elle se coupait sur le point de séparation.

Vu au passage, ancien et hors du lot : dans Explorer, le badge « En cours » s'affiche sur toutes les cartes, même pour un événement à
venir (`components/events/EventCard.tsx`, fichier non touché ici).

Run 1234, causes et corrections :

- `edition-validation`, `f2b-type-evenement` : ils refusaient « SPORT » et « THEATRE » au nom de l'ancienne liste fixe ; adaptés (§ 5) ;
- `canaux-interface` : garde d'un autre `is_visible` (canaux de vente des billets) ; la nouvelle lecture y est déclarée, avec sa raison ;
- `admin-parrainage` (aucune réussite annoncée sans appel réseau) : l'appel existait, mais reçu en paramètre ; il est maintenant écrit
  dans le gestionnaire, la garde ne change pas ;
- captures de la page « Catégories » (4) : le nom lu d'une ligne par un lecteur d'écran ne reprenait pas tout le texte visible. Défaut
  réel, corrigé : « Modifier Festivals 3 événements à venir, sur l'accueil ». axe ne trouve plus rien, liste et fenêtre de saisie.
