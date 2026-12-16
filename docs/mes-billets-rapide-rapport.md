# Lot « Mes billets rapide » — rapport

Branche `perf/mes-billets`, partie de `main` `3106825ffa` (fusion 2c). Aucune migration, aucun appel d'API ni statut modifié,
aucun test retiré, aucun seuil baissé, aucun budget JS relevé. Essai de Fallou sur son téléphone : bon.
Fusion en squash dans `main` sur son feu vert du 16/12.

## 1. Résultat

| Mesure (médiane de 5 passages) | `main`, 1215 | 1218 (rapide) | 1219 (complet) | 1221 (rapide, version fusionnée) |
|---|---|---|---|---|
| Mes billets, score | 89 | 91 | 97 | **98** (98 ; 99 ; 98 ; 100 ; 98) |
| Mes billets, TBT | 420 ms | 367 ms | 202 ms | **109 ms** |
| Mes billets, affichage principal | 1,39 s | 0,97 s | 1,08 s | 1,00 s |
| Accueil, score / TBT | 93 / 284 ms | 99 / 41 ms | 100 / 45 ms | **100 / 38 ms** |
| Fiche, score / TBT | 93 / 308 ms | 99 / 32 ms | 100 / 21 ms | **99 / 52 ms** |

La machine du run 1218 était plus rapide que la référence (ralentissement ×6,8 au lieu de ×4) : mesure plus sévère, acceptée par le
contrôle de fiabilité pour cette raison. Les mesures des runs 1219 et 1221 sont valides.

| Objectif de la consigne | État |
|---|---|
| Mes billets ≥ 90 sur deux mesures concluantes de suite | **tenu** : 91, 97, puis 98 (runs 1218, 1219, 1221) |
| Médiane ≥ 92 | tenu aux runs 1219 et 1221, pas au run 1218 (91) |
| TBT < 300 ms | tenu aux runs 1219 et 1221, pas au run 1218 (367 ms) |
| JS avant le marqueur < 150 Ko | tenu : **0 Ko**, le billet s'affiche avant tout JavaScript. Le JavaScript du premier chargement, lui, n'a pas baissé : 210 Ko (§ 2) |
| Accueil et fiche ≥ 90 | tenu |
| QR, hors ligne, transfert, billets reçus, agenda | tenu : 746 suites sur 746, terrain 18/18, e2e entier vert (run 1219) |
| `design-systeme` vert | tenu |

## 2. Audit de départ (sans run, sur les fichiers du run 1215)

- **JavaScript avant le billet : 212,3 Ko compressés, 17 fichiers.** Environ 175 Ko sont communs à toutes les pages (React 64,1,
  Next 66,9, interface partagée 22,5, gabarit 8,7, divers). Propre à Mes billets : 37,8 Ko. **Passer sous 150 Ko en chargement réel
  est donc impossible sans toucher au socle React/Next** : même une page vide charge 175 Ko.
- **Tâches longues** (durées du téléphone de référence) : 281 ms au démarrage de React et Next, communes à toutes les pages ; 119 ms
  pour créer la liste dans le navigateur ; 89, 88 et 56 ms de mise en page ; 64 ms pour Supabase ; le reste entre 50 et 80 ms.
- **Cause** : le serveur envoyait un squelette. Le navigateur attendait tout le JavaScript, puis dessinait les dix billets d'un bloc.

Retiré du premier affichage :

| Élément | Avant | Maintenant |
|---|---|---|
| Dessin de la liste et des cartes | créé par le navigateur après 212 Ko de JS | dans le HTML du serveur, visible sans JS |
| Billets dessinés d'emblée | 10 | 3 ; les 7 suivants au repos, au glissement ou au changement d'onglet |
| Confirmations (remboursement, annulation de transfert) | montées fermées dans chaque carte | montées à leur première ouverture |
| Tirer pour actualiser | actif au premier rendu | au repos |
| Compilation du JavaScript (react-dom, Next, page, Supabase) | sur le fil principal, au fil de l'eau | en arrière-plan (Chrome 136 et suivants) |

## 3. Îlots

Les cartes sont des composants client **dessinés par le serveur**, que React reprend ensuite par petites tranches. Je n'ai pas fait de
cartes purement serveur : il aurait fallu remplacer la carte sans QR par une carte avec QR sous les yeux du client, à l'entrée.

| Îlot | Quand il se charge |
|---|---|
| QR du premier billet visible | tout de suite |
| Onglets et compteurs | tout de suite |
| QR des autres billets | quand le billet arrive à l'écran ou est touché (inchangé) |
| QR en plein écran, confirmations | préchargés au repos, montés au geste |
| Fenêtre de transfert, aide au transfert, billets reçus, agenda | préchargés au repos, montés au geste |
| Tirer pour actualiser, temps réel | au repos |
| Synchronisation hors ligne | inchangée, après le chargement |
| Onglet « Tables », fête après achat | au geste (inchangé) |

## 4. Ce qui a été changé

- `app/tickets/TicketsView.tsx`, `page.tsx` : liste lue pendant le rendu, écrite en HTML dans la même réponse.
- `components/providers/AuthProvider.tsx` : **première** annonce de session appliquée en basse priorité. Sans cela, React reprenait
  toute la page d'un bloc. La déconnexion et les annonces suivantes restent immédiates.
- `lib/ui/premier-geste.ts` : l'aide au transfert ou un onglet touché avant l'arrivée du JavaScript est refait une fois, une seule.
  **Jamais une action** (§ 4 bis).
- `lib/ui/revele-html.ts` : le HTML reçu est affiché avant la reprise par React. Il s'appuie sur deux noms internes de React (`$RB`,
  `$RV`) ; un test échoue si une montée de version les change, et sans eux la fonction ne fait rien.
- `scripts/compile-hints.mjs`, branché dans `next.config.mjs` : une ligne de commentaire en tête des fichiers du premier chargement
  demande à Chrome de les compiler en arrière-plan. C'est le gain principal de l'accueil et de la fiche. **Safari et Firefox ignorent
  ce commentaire : ils ne gagnent ni ne perdent rien.**
- `lib/validations/phone.ts` : deux fonctions de numéro de téléphone sorties telles quelles de `auth.ts`, qui les ré-exporte. La
  fenêtre de transfert n'embarque plus la bibliothèque zod (25 Ko).

## 4 bis. Bouton « refait une fois » : liste fermée (question de Fallou)

Jusqu'au run 1220, **tous** les boutons de Mes billets étaient refaits, donc aussi « Transférer », « Me faire rembourser » et « Annuler le
transfert ». Cela n'ouvrait que la fenêtre de confirmation, sans rien envoyer. Le paiement n'a jamais été concerné : il n'est pas sur cet
écran.

Maintenant, seuls les boutons marqués un par un (`data-ev-rejouable`) sont refaits : l'aide (en-tête et carte) et les onglets de Mes
billets. Tout autre bouton touché trop tôt ne fait rien ; la personne le touche de nouveau. Toucher une action efface aussi la note
d'une aide touchée juste avant. Le QR en grand n'a pas besoin d'être refait : son bouton n'existe qu'une fois le JavaScript arrivé.

Preuves :

- écran rendu par le serveur, billet transférable, remboursable ou en cours de transfert : les trois boutons sont présents et sans marque ;
- tout le code de `app/`, `components/`, `hooks/` et `lib/` : trois endroits posent la marque, aucun dans le paiement ;
- navigateur, terrain 19 : « Transférer » touché avant le JavaScript n'ouvre rien ; touché de nouveau, il ouvre sa fenêtre.

L'essai de Fallou sur son téléphone a précédé ce changement.

## 5. Défauts trouvés en chemin

- **Corrigé.** Sur `main`, toucher « Transférer », l'aide ou « Billets reçus » pour la première fois **sans réseau** remplaçait tout
  l'écran, billet compris, par la page d'erreur. Ces fenêtres sont maintenant préchargées.
- **Reste.** L'onglet « Tables » du titulaire d'une table n'est pas préchargé : ouvert pour la première fois sans réseau, il garde ce défaut.

## 6. Points demandés à part

- **Couleur `#F05A1A`** retirée du texte de la vitrine : `design-systeme` est vert.
- **Cartes « À la une »** : le cadre carré n'était **pas** fait dans la 2c. Il l'est ici, carré sur téléphone et 16:10 au-delà ;
  l'affiche entière sur fond flouté y était déjà. Aucune capture de la CI ne montre cette rangée : **à regarder à l'essai**.

## 7. Tests

Ajoutés :

- `e2e/terrain.spec.ts` **18** : billet ouvert, puis réseau coupé : QR calculé sur le téléphone et renouvelé, QR en grand, agenda,
  transfert sans perdre le billet, page rouverte hors ligne.
- `e2e/terrain.spec.ts` **19** : billet affiché avant le JavaScript ; aide et onglet touchés trop tôt refaits une seule fois, « Transférer » jamais.
- `tests/schema/mes-billets-rapide.test.ts` (22 contrôles) et `tests/schema/mes-billets-compilation.test.ts` (2).

Modifiés :

| Test | Ancienne valeur | Nouvelle valeur |
|---|---|---|
| `tests/schema/design1e-vitesse.test.ts` | `await fetchUserProfile(newSession.user.id, newSession);` | `await fetchUserProfile(newSession.user.id, newSession, apply);` |
| `tests/audit/cvpoids2/scenario.ts` (banc) | portée sans ces noms | `firstAnnounceRef`, `startTransition`, `applyNow` ajoutés ; scénarios inchangés |
| `e2e/perf.spec.ts`, Mes billets | drapeau absent | `serverRendered: true` (le billet est visible avant le JavaScript) |

CI (`verify.yml`) : branches `perf/**` ajoutées ; ligne `ci-parcours: <phases>` pour jouer des parcours e2e en mode rapide, après la mesure.

## 8. Runs

**Runs complets de la branche : 1/2. Runs rapides : 5/6.** Le run complet déclenché par la fusion dans `main` est le second : 1222. Avec le run rapide du correctif de mesure (§ 9), les deux budgets sont épuisés : 2/2 et 6/6.

| Run | Type | Résultat |
|---|---|---|
| 1216 | rapide | Rouge. Écran en erreur : promesse de React enchaînée à tort. Mesure sans valeur. Corrigé, test ajouté |
| 1217 | rapide | Rouge. Suites 81/81 ; terrain 17/18 (billet en double un instant) ; Mes billets 87, TBT 534 ms |
| 1218 | rapide | **Vert.** Suites 85/85, fumée 3/3, terrain 18/18, budgets tenus, Mes billets 91 |
| 1219 | **complet** | **Vert.** 746 suites sur 746, e2e entier, captures, responsive, budgets ; Mes billets 97, TBT 202 ms |
| 1220 | rapide | Vert. Ce rapport seulement, deux suites, sans mesure |
| 1221 | rapide | **Vert.** Liste fermée du § 4 bis : suites 85/85, terrain 18/18, budgets tenus, Mes billets 98, TBT 109 ms |
| 1222 | **complet**, `main` | Rouge sur la seule réaction au toucher d'Explorer, défaut de l'outil de mesure (§ 9). Suites 746/746, e2e, responsive et budgets verts ; Mes billets 99, accueil 100, fiche 99 |

## 9. Pour l'audit final

- Onglet « Tables » ouvert pour la première fois sans réseau : la page d'erreur remplace l'écran (§ 5).
- Noms internes de React `$RB` et `$RV` (`lib/ui/revele-html.ts`) : à revérifier à chaque mise à jour de React ou de Next. Le test
  « révélation du HTML reçu » de `tests/schema/mes-billets-rapide.test.ts` devient rouge s'ils changent.
- **Réglé le 16/12** : timeouts du toucher « puce de filtre » Explorer (runs 1196, 1204 et 1222, donc avant ce lot aussi). L'outil
  `scripts/e2e/perf-mobile.mjs` cherchait « Catégorie » puis « Quand ? » ; une page affichée entre les deux recherches faisait retenir
  « Quand ? », dont le panneau recouvrait ensuite la page. Les puces « Catégorie » ont maintenant 5 s pour elles seules, et un panneau
  ouvert est refermé avant le toucher suivant. Aucun seuil ni écran changé. Preuve : `node scripts/e2e/perf-mobile.mjs --dry` (deux essais
  ajoutés, rouges avec l'ancienne logique).

## 10. Essais abandonnés

Essayé et abandonné, d'après les mesures au banc : attendre la liste avant d'envoyer la page (TBT 471 ms contre 299) ; ne pas mettre en
page les vignettes hors écran (20 ms seulement).
