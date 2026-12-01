# Lot « Dépendances » — montée en Next 16 (et fin de l'erreur d'hydratation n° 418)

Branche `deps/next16`, depuis main `7fd5f0de1`, main `7f407a437` fusionné le 01/12. Non fusionnée. Worktree `event-village-next16` avec son propre `node_modules`
(installé par npm, sans jonction vers `event-village-recette`). Aucune construction locale : la CI construit.

> **Reprise du 01/12 terminée : run complet 979 entièrement vert.** Next 16.4.6 en webpack, six budgets tenus, mesure ≥ 90 sur les trois pages, 0 erreur d'hydratation sur 4 runs de stress. Pas de fusion. Détail : § « Reprise du 01/12 ». Les sections suivantes (« À lire en premier » à « Reprise ») sont celles de l'arrêt du 28/11, gardées telles quelles ; les chiffres à jour sont dans la section de la reprise.

## Fusion du 01/12

Feu vert de Fallou. main n'avait pas bougé depuis `7f407a437` (fusion sans conflit, aucune migration nouvelle : manifeste
inchangé). Commit de fusion : `2cdf3bae4` (merge --no-ff de `ec8fd7417`, pas de squash). Runs : run rapide 988 (5/5, budgets tenus aux nouvelles valeurs, mesure 94/95/93), puis run complet **989** entièrement vert (694/694, e2e, responsive 0 défaut, budgets, mesure 93/93/96).

Budgets JS appliqués (`scripts/js-budget.json`, poids sous Next 16 au run 979 + 10 000 octets ; rien d'autre relevé) :

| Route | Avant | Après |
| --- | ---: | ---: |
| `/` | 226 342 | **192 591** |
| `/events/[id]` | 233 316 | **200 991** |
| `/tickets` | 250 417 | **216 327** |
| `/controller/scanner` | 234 911 | **200 702** |
| `/billet/hors-ligne` | 224 268 | **190 972** |
| `/explore` | 235 712 | **203 000** |

`tests/schema/design1c-scanner` (« budget du scanner non relevé ») attend désormais 200 702 (égalité stricte, valeur plus
basse). CLAUDE.md § 6 : Next 16.4.6 en webpack, procédure `db push` du CLI 3.4.0, fin de l'étape « retirer `[inbucket]` ».

**Pour plus tard** : le champ « Rechercher un événement » d'Explorer compté en double juste après le chargement (4 relevés
aux runs 977 et 979, sans erreur, seul une fois la page hydratée ; 2 sans segment caché du flux, cause non établie) : à
reprendre avec l'option A du lot poids 2 (annonce de la session après l'hydratation), trace Playwright à l'appui.

## Reprise du 01/12 (après le lot « poids 2 »)

**Terminé, non fusionné.** Run complet **979** (`091155816`, id 46629551814) **entièrement vert** :
- **suites** : 694 sur 694 ;
- **e2e** : 787 captures et toutes les phases, recette comprise ;
- **responsive** : 0 défaut ;
- **budgets** : les six tenus, marges de 42 325 à 44 209 octets ;
- **mesure mobile** : accueil 91, fiche 91, Mes billets 90 ;
- **hydratation** : 0 erreur sur 4 runs de stress (969, 972, 977, 979 : 4 392 chargements), cas précis compris.

La reprise a trouvé et corrigé un changement cassant de Next 16 que les suites ne voyaient pas : le lot de codes hors ligne était illisible, aucun billet hors ligne ne s'enregistrait. Elle a aussi traité :
- l'accueil, que Next 16 faisait passer sous 90 par ses préchargements ;
- la cause de l'intermittent carte B, une course du cache de Next présente aussi en 15 ;
- trois contrôles inexacts : code de retrait, invariants de la boîte d'envoi, champ en double de l'inscription pro.

**Point ouvert, signalé** (§ Preuve) : 4 doublons passagers du champ de recherche d'Explorer relevés juste après `load`, toujours seuls une fois la page hydratée, jamais avec une erreur. Deux sont expliqués (copie cachée du flux), la cause des deux autres n'est pas établie.

Les budgets n'ont pas été relevés (proposition en fin de section).

### Ce qui a été fait, dans l'ordre

| Commit | Contenu |
| --- | --- |
| 18dd528bb | fusion de main `7f407a437` (lot poids 2 fusionné). Deux conflits, gardés des deux côtés : `verify.yml` (branches `deps/**` et `avis/**`, `poids/**`, `cv/**`) ; `next.config.mjs` (`supabaseStorageIsLoopback` de ce lot, `sharedSource`/`sharedWithLayout` du poids 2). `package.json` et le verrou : inchangés par main. `npx -y npm@10.9.9 install --package-lock-only` : verrou inchangé ; `npm ci --dry-run --ignore-scripts` accepté par npm 10.9.9 et 11.6.2. Worktree `event-village-next16`, son propre `node_modules` (`npm ci` par npm 10.9.9, 552 paquets, aucune jonction) |
| ccc054467 | complément : test l12a « code de retrait » exact (§ Complément) |
| 71f033dd9 | complément : carte B, cause trouvée et corrigée (§ Complément) |
| e304cb016 | groupe de stress « cas précis » ; étape responsive 40 → 50 min |
| 3f0e5abc5 | captures : titre attendu avant les contrôles ; journal de la vignette hors ligne |
| 546ad1c24 | `docs/deploiement-projet-neuf.md` § 3 septies : procédure `db push` du CLI 3.4.0 |
| c3a557a1e | **changement cassant trouvé** : lot hors ligne illisible sous Next 16 (§ Changements cassants trouvés à la reprise) |
| 47f9b4ed9 | inscription pro avec code : contrôle strict après la fin du flux |
| 09170072d, 8cac8c37c | accueil : préchargements de Next 16 coupés (tentatives 1 et 2 sur la mesure) |
| e6745ba9a | invariants de la recette exacts (boîte d'envoi) |

### Changements cassants trouvés à la reprise

Le tableau « Changements cassants de Next 16 et de React 19 » plus bas reste valable. Le run complet en a fait apparaître
trois de plus, invisibles aux suites (elles appellent les routes sans `next start`) :

| Changement | Effet constaté | Traitement |
| --- | --- | --- |
| `next start` retire l'en-tête `Content-Encoding` de toute réponse de route (`FORBIDDEN_HEADERS = ['content-length', 'content-encoding', 'transfer-encoding']`, `next/dist/server/send-response.js`), et sa couche de compression (`compress`, `next/dist/server/lib/router-server.js`) s'applique aux routes API | `GET /api/tickets/[id]/offline-codes` compressait lui-même son lot (lot 8, fix(8.2x), quand `next start` ne compressait pas les routes API) : le lot partait recompressé, sans son en-tête. Navigateur : « réponse illisible (HTTP 200) Unexpected token '', "�…" is not valid JSON ». Terrain n° 10 du run 972 : `content-encoding=gzip encodedBodySize=16452 decodedBodySize=16424` (corps « décodé » encore au format gzip). **Aucun billet hors ligne n'était enregistré** : 4 captures hors ligne, recette acte 4, fumée étape 12, terrain n° 1, 2, 10, 13 et 14 rouges | la route rend du JSON ; la compression gzip est celle de `next start` (`compress: true`). Run 977 : terrain n° 10 vert (gzip, sous 40 000 octets), toutes les captures hors ligne vertes |
| préchargement par segments : chaque adresse est préchargée **avec ses paramètres** | accueil : 52 requêtes contre 43 sous Next 15 (run 962) ; 9 requêtes RSC d'Explorer (`/explore`, `?quand=aujourdhui`, `weekend`, `semaine`, `?gratuit=1`, chacune en deux temps) traitées pendant le chargement ; Next 15 n'en faisait qu'une (regroupée par chemin) | raccourcis et formulaire de recherche de l'accueil en `prefetch={false}`, comme les pastilles et les « Tout voir » depuis le design 1b (§ Mesure mobile) |
| React 19.3 : révélation groupée du flux (`$RC` met la frontière à l'état `$~`, `$RV` révèle jusqu'à 300 ms plus tard) et frontière « en attente » mise à jour avant sa révélation rendue par le navigateur sans hydratation ni erreur (`retrySuspenseComponentWithoutHydrating`, `isSuspenseInstancePending` vrai pour `$?` et `$~`) | la copie du serveur reste **cachée** dans `<div hidden id="S:…">` jusqu'à `$RV` : un élément repère compté juste après `load` paraît en double (run 972 : deux `#partenaire-code-invitation`, l'un vide dans la section « 4. Invitation » du rendu serveur ; run 977 : deux champs de recherche sur Explorer, client, sombre, 1 440 px, « 1 segment caché du flux »). Rien de visible ; l'instantané pris après l'échec ne montre qu'un champ ; aucune erreur n° 418 | ce n'est pas un écart de rendu entre le serveur et le navigateur. Test de l'inscription pro : contrôle strict après la fin du flux (plus aucun segment caché). Le déclencheur est l'annonce de la session (contexte de la racine) pendant cette fenêtre : la reprendre fait partie de l'« option A » du poids 2, à refaire après ce lot |

### Preuve : l’erreur n° 418 a disparu (4 runs)

Ligne `ci-hydratation: stress` sur chacun des runs ; les groupes (page tardive, rechargements répétés, flux retardé ;
visiteur ET connecté ; accueil, Explorer, fiche, tableau de bord, calendrier, commandes) et les scénarios d'horloge tournent
dans le job responsive.

| Run | Groupes de stress | Morceaux de page retardés | Scénarios (fuseau, minuit, réseau, processeur…) | Cas précis | n° 418 dans le journal |
| --- | --- | ---: | --- | --- | ---: |
| 969 (rapide) | 720 chargements, **0 erreur** | 3 324 | 304 chargements, 0 erreur | 74 chargements, 0 erreur | 0 |
| 972 (complet) | 720 chargements, **0 erreur** | 3 324 | 304 chargements, 0 erreur | 74 chargements, 0 erreur | 0 |
| 977 (complet) | 720 chargements, **0 erreur** | 3 324 | 304 chargements, 0 erreur | 74 chargements, 0 erreur (1 doublon passager relevé, voir plus haut) | 0 |
| 979 (complet) | 720 chargements, **0 erreur** | 3 324 | 304 chargements, 0 erreur | 74 chargements, 0 erreur (3 doublons passagers relevés, voir ci-dessous) | 0 |

Avant (main sous Next 15, run 809 de la preuve du lot stabilité) : un n° 418 sur 36 chargements « page tardive » ; et au
lot poids 2, runs 916 et 918 : un n° 418 chacun (Explorer et accueil, flux retardé).

#### Cas précis de la consigne

Groupe « cas précis » (e2e/hydratation.responsive.spec.ts, `EXACT_CASES`) : conditions des tests d'origine (projet
responsive, fuseau de Dakar, aucun retard ajouté, largeur posée puis page rechargée), clair et sombre ; erreur
d'hydratation ou élément repère absent ou en double = échec. Plus le test d'origine lui-même, qui tourne à chaque run.

| Cas | Chargements par run | 969 | 972 | 977 | 979 | Test d'origine |
| --- | ---: | --- | --- | --- | --- | --- |
| Explorer, deux champs « Rechercher un événement » (recette acte 4), visiteur et client, 390 et 1 440 px | 24 | 0 | 0 | 0 (1 doublon passager caché, relevé) | 0 (3 doublons passagers relevés) | recette acte 4 : 972 rouge (lot hors ligne, sans rapport), 977 vert, 979 vert |
| `/partner/register?ref=…`, deux `#partenaire-code-invitation`, clair et sombre | 12 | 0 | 0 | 0 | 0 | lot13c1.responsive:87 : 969 vert, **972 rouge en sombre (copie cachée du flux, voir plus haut)**, 977 vert, 979 vert (clair et sombre) |
| flèche du menu du compte dans l'en-tête (n° 418 « HTML » du run 912 : fiche, 1 440 px), visiteur et client | 20 | 0 | 0 | 0 | 0 | responsive « fiche » sombre : vert aux 4 runs |
| `/tables/reservations`, client, 320, 360 et 390 px, services ouverts | 18 | 0 | 0 | 0 | 0 | responsive « tables-reservations » clair : vert aux 4 runs |

Doublons passagers (relevé ajouté au run 977, sans verdict) : le champ « Rechercher un événement » d'Explorer compté deux fois juste après `load`, une seule fois dès que la page est hydratée, sans aucune erreur :

- run 977, client, sombre, 1 440 px : avec 1 segment caché du flux (copie du serveur, mécanisme expliqué ci-dessus) ;
- run 979, client, sombre, 390 px : avec 1 segment caché ;
- run 979, visiteur, clair, 390 px, et visiteur, sombre, 1 440 px : **sans** segment caché. Cause non établie ;

4 cas sur 48 chargements d'Explorer relevés. Le test d'origine (recette acte 4, qui remplit le champ juste après le chargement) est vert aux runs 977 et 979. À reprendre avec le lot de l'« option A » (annonce de la session), avec une trace Playwright de ces chargements.

### Poids JavaScript (webpack, Next 16)

Octets gzip du premier chargement (`scripts/js-budget.mjs`, mesure inchangée). Identiques aux runs 969, 972, 977 et
979 (aucun code du navigateur changé par les correctifs de la reprise, sauf deux `prefetch={false}`).

| Route | Budget | Next 15 (main, run 962) | Next 16 (run 979) | écart Next 16 − Next 15 | marge sous le budget |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 226 342 | 152 951 | 182 591 | +29 640 | 43 751 |
| `/events/[id]` | 233 316 | 161 349 | 190 991 | +29 642 | 42 325 |
| `/tickets` | 250 417 | 176 869 | 206 327 | +29 458 | 44 090 |
| `/controller/scanner` | 234 911 | 162 082 | 190 702 | +28 620 | 44 209 |
| `/billet/hors-ligne` | 224 268 | 151 681 | 180 972 | +29 291 | 43 296 |
| `/explore` | 235 712 | 163 629 | 193 000 | +29 371 | 42 712 |

Avant le lot poids 2, la même montée dépassait les six budgets de 17 827 à 21 194 octets (run 845) ; le lot poids 2 a
regagné 59 532 à 59 684 octets par route.

### Mesure mobile (seuil 90, médiane de 5 passages, Lighthouse 13.6, même calibration)

| Page | Next 15 (main, run 962) | 969 | 972 (complet) | 977 (complet) | 979 (complet) |
| --- | --- | --- | --- | --- | --- |
| Accueil | 94 — TBT 272 ms | faussée | **88** — TBT 460 ms | **89** — TBT 417 ms | **91** — TBT 380 ms |
| Fiche « ce soir » | 95 — TBT 229 ms | faussée | 92 — TBT 342 ms | 91 — TBT 342 ms | 91 — TBT 357 ms |
| Mes billets | 96 — TBT 214 ms | faussée | 90 — TBT 414 ms | 94 — TBT 284 ms | 90 — TBT 407 ms |

Run 969 : mesure faussée et refaite deux fois, sans résultat utilisable (« machine trop rapide », indice de puissance 3 250 à
3 746, ralentissement ×6,5 à ×7,5 hors de la plage habituelle) : aucune note retenue.

Accueil sous 90 : cause cherchée dans le travail du navigateur, rapports Lighthouse de l'accueil 962 (Next 15) et 972/977
(Next 16) comparés (fil principal, amorçage par script, longues tâches, requêtes) :

```
                               962 (Next 15)   972 (Next 16)   977 (Next 16, tentative 1)
requêtes                            43              52              45
fil principal, « Other »         990 ms         1 293 ms        1 204 ms
style et mise en page            353 ms           604 ms          355 ms
plus longue tâche          265 ms (31255)   317 ms (93794)  335 ms (93794)   ← hydratation : routeur et client de Next
requêtes RSC à l'affichage   1 (/explore)    9 (/explore ×2, ?quand=aujourdhui ×2, weekend ×2, semaine ×2, ?gratuit=1)   2
```

- Tentative 1 (09170072d) : les 4 raccourcis « Aujourd'hui », « Ce week-end », « Cette semaine », « Gratuit » préchargés à
  l'affichage (Next 16 précharge chaque jeu de paramètres) → `prefetch={false}`, comme les pastilles et les « Tout voir »
  (règle du design 1b). Run 977 : 7 requêtes de moins, TBT 460 → 417 ms, accueil 88 → 89.
- Tentative 2 (8cac8c37c) : les 2 requêtes `/explore` restantes venaient du formulaire de recherche (`next/form` précharge
  son action) → `prefetch={false}`. Run 979 : plus aucune requête RSC à l'affichage (43 requêtes, autant que sous Next 15), TBT 417 → 380 ms, accueil 89 → **91**.
- Tentative 3 : non nécessaire. Les trois pages sont au-dessus du seuil, Mes billets juste au seuil (90 au run 979 ; 94 au 977).

Le reste de l'écart est dans l'exécution de Next et de React, pas dans le code de l'application. Dans le profil processeur
du job perf (scripts/e2e/perf-profil.mjs), le temps JavaScript de l'accueil n'est pas plus haut sous Next 16 (869 contre
867). Ce qui grossit est la tâche d'hydratation : évaluation des modules, décodage du flux RSC, puis rendu (module 55448 et
`appBootstrap` de 93794, ordonnanceur `A`). Next 16 hydrate pourtant dans une transition (`startTransition(() =>
hydrateRoot(…))`, next/dist/client/app-index.js:289).

### Captures comparées

Comparaison pixel par pixel (écart de canal > 32, `compare-captures.py` du scratchpad) des 24 captures de référence du run
834 et des mêmes captures du run complet 979 ; témoin : main sous Next 15 (run 962, après le poids 2).

| Capture | 834 → 979 (écart %) | 962 → 979 (écart %) | taille |
| --- | ---: | ---: | --- |
| accueil__mobile__clair | 0.060 | 0.000 | 780x1688 (identique) |
| accueil__mobile__sombre | 0.060 | 0.000 | 780x1688 (identique) |
| accueil__ordinateur__clair | 0.095 | 0.001 | 1440x900 (identique) |
| accueil__ordinateur__sombre | 0.095 | 0.001 | 1440x900 (identique) |
| admin-accueil-a-faire__mobile__clair | 1.270 | 0.485 | 780x1688 (identique) |
| admin-accueil-a-faire__mobile__sombre | 1.268 | 0.488 | 780x1688 (identique) |
| admin-accueil-a-faire__ordinateur__clair | 0.017 | 0.004 | 1440x900 (identique) |
| admin-accueil-a-faire__ordinateur__sombre | 0.017 | 0.004 | 1440x900 (identique) |
| explorer-concerts__mobile__clair | 0.000 | 0.000 | 780x1688 (identique) |
| explorer-concerts__mobile__sombre | 0.000 | 0.000 | 780x1688 (identique) |
| explorer-concerts__ordinateur__clair | 0.167 | 0.039 | 1440x900 (identique) |
| explorer-concerts__ordinateur__sombre | 0.167 | 0.039 | 1440x900 (identique) |
| fiche-en-cours__mobile__clair | 0.207 | 0.062 | 780x1688 (identique) |
| fiche-en-cours__mobile__sombre | 0.207 | 0.062 | 780x1688 (identique) |
| fiche-en-cours__ordinateur__clair | 0.318 | 0.067 | 1440x900 (identique) |
| fiche-en-cours__ordinateur__sombre | 0.318 | 0.067 | 1440x900 (identique) |
| mes-billets__mobile__clair | 0.011 | 0.000 | 780x1688 (identique) |
| mes-billets__mobile__sombre | 0.011 | 0.000 | 780x1688 (identique) |
| mes-billets__ordinateur__clair | 0.158 | 0.195 | 1440x900 (identique) |
| mes-billets__ordinateur__sombre | 0.164 | 0.095 | 1440x900 (identique) |
| partenaire-tableau-de-bord__mobile__clair | 0.122 | 0.000 | 780x1688 (identique) |
| partenaire-tableau-de-bord__mobile__sombre | 0.115 | 0.000 | 780x1688 (identique) |
| partenaire-tableau-de-bord__ordinateur__clair | 0.265 | 0.000 | 1440x900 (identique) |
| partenaire-tableau-de-bord__ordinateur__sombre | 0.261 | 0.000 | 1440x900 (identique) |

Écart de fond entre deux runs de main sous Next 15 (834 → 962) : 0 à 1,31 %, uniquement dans des données (montants et
mois du tableau de bord de l'administration, heures et dates des billets, compteurs). Run 979 : les 24 captures ont la même taille que les références ; les écarts vont de 0 à 1,27 % face à 834 et de 0 à 0,49 % face à 962, dans les mêmes zones de données. Contrôlé à l'œil sur les plus forts (administration en mobile : montants du mois ; Mes billets en ordinateur : heures et dates ; fiche en cours : heures). **Aucune différence de mise en page.** Images côte à côte dans le scratchpad (`diff-834-979`, `diff-962-979`).

### Capture « pilotage — aperçu » (axe document-title)

Next sert les métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`) : le `<title>` peut arriver après le
contenu, et axe le cherchait avant lui. `e2e/captures.spec.ts` attend désormais un titre non vide (30 s au plus, attente
sur condition, aucun délai fixe) avant les contrôles et note l'attente quand elle dépasse 200 ms ; un titre qui n'arrive
jamais reste un échec nommé. Résultat : capture verte aux runs 972, 977 et 979 (mobile et ordinateur, clair et
sombre : 12 captures de pilotage par run) ; aucune note d'attente de plus de 200 ms (le titre était déjà là à la fin des actions : 0 note aux runs 977 et 979).

### Capture « billet en vignette hors ligne » (runs 930 et 953 du poids 2)

Journal ajouté (lignes `[vignette]` d'e2e.log) : réponses de `GET /api/tickets` (disponibilité hors ligne de chaque billet),
réponses de `/offline-codes` (statut, code de refus), issue de chaque téléchargement demandé (`ev:offline-download` annoncé
par `components/tickets/OfflineTicketsSync.tsx`, sans rien écrire en console) et messages `[hors-ligne]`. Ce qu'il montre :

- run 972 : chaque téléchargement finit en `server` (« réponse illisible (HTTP 200) ») : c'est le changement cassant de
  Next 16 ci-dessus, pas la cause des runs 930 et 953 (Next 15, réponse lisible) ;
- runs 977 et 979 : lot enregistré (lot enregistré 843 à 1 635 ms après le chargement, chaque téléchargement en « saved », réponses 200 lisibles).

Cause des rouges 930 et 953 (Next 15) : non reproduite depuis. Le journal reste en place et dira, la prochaine fois, s'il
s'agit d'un refus de la route, d'un téléchargement jamais demandé ou d'un lot écrit puis effacé.

### Complément (run 962 de main)

**l12a, « le code n'est jamais rendu par la route »** : l'ancien contrôle cherchait les 4 chiffres dans tout
`JSON.stringify(body)`, et un code tiré au hasard (2026, 1459…) se trouve aussi dans une date ou un identifiant de la
réponse. `tests/helpers/code-fuite.ts` (`codeLeaks`) compte comme fuite :
- la valeur exacte d'un champ texte ;
- un nombre rangé sous un nom de code ;
- un mot entier isolé d'un texte (découpé aux espaces, ponctuation de bord retirée) ;
- une clé d'objet.

Les trois contrôles du suivi, du livreur et de la partenaire l'emploient. Le suivi vérifie aussi, à chaque run, que la même
réponse avec le code rendu est vue comme une fuite. Preuve : `tests/schema/code-fuite.test.ts`, faux rouges d'avant écartés
(2026, 1459, 4214, 8459, 6000, 1000, 1764, 5299, tous présents dans le JSON), fuite vue sous 10 formes pour les 10 000 codes.

**Carte B, « arrêt de vente d'une catégorie »** : 52 journaux responsive relus, 50 passages entre 22 et 482 ms et 2 échecs
au-delà de 65 s (runs 918 et 962), rien entre les deux. Run 917 vert et 918 rouge sur le même code : la cause ne tient pas à
la construction. Cause, lue dans Next (même logique en 15 et en 16) :
- une entrée de `unstable_cache` est datée à son **écriture** dans le cache (`lastModified: Date.now()`, file-system-cache.js) ;
- `revalidateTag` ne périme que les entrées écrites **avant** lui (`expiredAt > lastModified`, tags-manifest.external.js) ;
- une relecture du catalogue commencée par une autre page avant l'arrêt de vente, puis écrite dans le cache après
  l'invalidation, passe donc pour fraîche 60 s, plus le temps de la relecture suivante.

Le début du job responsive, où de nombreuses pages se rendent ensemble, est le moment propice : les deux échecs étaient le
1er et le 2e test du job.

Correctif, `lib/cache/invalidation-safe-cache.server.ts` :
- un compteur par étiquette avance juste avant `revalidateTag`, donc après l'écriture ;
- la valeur mise en cache porte les compteurs lus avant la base ;
- une valeur plus ancienne que la dernière invalidation n'est jamais servie : une entrée aux compteurs du moment est lue à la
  place ;
- il s'applique au catalogue (Explorer, accueil ; clé v3) et à la carte (clé v2).

`tests/schema/next16-cache-invalidation.test.ts` rejoue la course avec la règle de Next : sans la garde, l'ancien prix est
servi ; avec elle, le prix retiré, et une seule lecture de plus. Délais e2e après correctif : 46 ms (969), 60 ms (972),
59 ms (977), 119 ms (979).

La même course existe pour les caches `fiche-publique` et `accueil`, et pour les lieux (`lieux-publics`). Aucun test ne
les a vus échouer ; ils ne sont pas changés dans ce lot (lot à part proposé, même garde).

**n° 418 sur /tables/reservations** : voir le tableau des cas précis : 0 sur 4 runs.

### Recette, invariant de la boîte d'envoi (run 977, aussi au run 975 d'une autre branche, Next 15)

La recette vide la boîte d'envoi par la vraie route jusqu'à un passage à vide, puis lance le script des invariants (tsx,
quelques secondes). Ce script comptait **toute** ligne due à son départ : une échéance tombée entre-temps (rappel planifié,
nouvel essai) était prise pour un oubli de la vraie route. Désormais :
- `drainOutbox` note l'heure de départ du dernier passage à vide (`EV_OUTBOX_DRAINED_AT`) ;
- le script compte comme faute toute ligne `PENDING` déjà due à cette heure, et toute ligne restée `SENDING` ;
- il imprime chaque ligne due (`[INVARIANT-ENVOI]` : oubliée, ou devenue due après le passage), puis l'envoyeur les envoie
  comme avant.

Run 979 : six contrôles d'invariants, 0 ligne due trouvée à chaque fois (« dues trouvées : 0, dont 0 déjà dues au dernier passage ») ; recette verte.

### Procédure `db push` (CLI 3.4.0)

Écrite dans `docs/deploiement-projet-neuf.md`, § 3 septies (plus aucun retrait de `[inbucket]` : `config.toml` est écrit
pour le CLI 3.4.0). `config.toml` est toujours aligné après la fusion de main : `config validate` du CLI 3.4.0, en local,
répond `{"valid":true,"complete":true,…,"errors":[],"warnings":[],"message":"supabase\\config.toml is valid"}` ; options
vérifiées dans l'aide du CLI 3.4.0 (`db push --help` : « Local by default. Pass --remote for the linked project »).

```
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 config validate
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 link --project-ref <ref-du-projet>
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 migration list --remote
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 db push --remote --dry-run
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 db push --remote
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 migration list --remote
```

### Proposition de budgets (non appliquée, à décider)

Nouveau budget = poids sous Next 16 (run 979) + 10 000 octets, par route :

| Route | Budget actuel | Poids Next 16 (979) | Budget proposé | variation |
| --- | ---: | ---: | ---: | ---: |
| `/` | 226 342 | 182 591 | **192 591** | −33 751 |
| `/events/[id]` | 233 316 | 190 991 | **200 991** | −32 325 |
| `/tickets` | 250 417 | 206 327 | **216 327** | −34 090 |
| `/controller/scanner` | 234 911 | 190 702 | **200 702** | −34 209 |
| `/billet/hors-ligne` | 224 268 | 180 972 | **190 972** | −33 296 |
| `/explore` | 235 712 | 193 000 | **203 000** | −32 712 |

Effet : le filet de chaque route passe d'environ 43 Ko à 10 Ko au-dessus du poids actuel, au lieu des 42 à 44 Ko laissés
par le lot poids 2. `scripts/js-budget.mjs` n'est pas touché.

### Idées de fluidité de Next 16, classées par valeur (rien d'activé)

1. **Transitions de vue (`<ViewTransition>` de React, sans réglage dans l'App Router depuis Next 16.3**, guide
   `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`). Valeur haute pour un petit coût : la vignette d'un
   billet ou d'une carte d'événement qui s'agrandit en fiche (élément partagé), la révélation du squelette `loading.tsx` en
   contenu, un glissement avant/arrière entre onglets de Mes billets. Aucune bibliothèque, aucun octet de plus que React lui-même ;
   à respecter : mouvement réduit (déjà géré par `app/globals.css`), et la révélation groupée de React (`$RV`) qui anime
   déjà les frontières de flux.
2. **Préchargement à l'intention généralisé** (déjà la règle de l'accueil depuis le design 1b) : sous Next 16, chaque
   `<Link>` visible précharge son adresse avec ses paramètres (§ Mesure). Passer les écrans à listes de liens filtrés
   (Explorer, pilotage, administration) à `IntentLink` épargne du travail au chargement sur téléphone.
3. **`<Activity>` (garder l'état d'une page quittée : défilement, onglet, filtres)** — valeur réelle pour Explorer → fiche →
   retour, Mes billets → billet → retour. Mais Next ne l'emploie pour les pages que **sous `cacheComponents: true`** (guide
   `preserving-ui-state.md`) : changement de modèle de cache (rendu partiel), à faire avec le point 5. Pour un panneau à
   l'intérieur d'une page (onglets du pilotage), `<Activity mode="hidden">` marche seul et peut venir avant.
4. **`useEffectEvent`** (stable en React 19.2) : retirer les fonctions des dépendances d'effets (abonnements temps réel,
   minuteries de Mes billets) sans désactiver `exhaustive-deps` ; moins de réabonnements, gain modeste mais sûr.
5. **Rendu partiel (`cacheComponents`)** : coquille statique servie tout de suite et trous dynamiques en flux ; remplacerait
   les `unstable_cache` étiquetés (et la garde ajoutée ici) par `'use cache'` et `cacheTag`. Valeur haute, coût haut : toutes
   les pages, tous les caches, et les tests qui les lisent.
6. **React Compiler** : mémoïsation automatique ; les 283 constats ESLint coupés par ce lot sont le travail préalable.
   Valeur incertaine sur ces écrans (rendus déjà légers), coût élevé ; à mesurer sur Mes billets d'abord.

### Tests et CI modifiés à la reprise (signalés)

| Fichier | Changement | Raison |
| --- | --- | --- |
| `tests/parcours/l12a-commandes.test.ts` | `JSON.stringify(body).includes(code)` → `codeLeaks(body, code)` (×3) ; vérification que la même réponse avec le code est vue | faux rouge du run 962 ; contrôle exact, preuve par `tests/schema/code-fuite.test.ts` (nouveau) |
| `tests/schema/design1b-cache-invalidation`, `design1b-catalogue`, `carte-b-donnees`, `tests/audit/cvcb-2-gardes` | `unstable_cache(readCatalogEvents|readMapEntries, …)` → `invalidationSafeCache(…)` ; carte `v1` → `v2` | même cache, même étiquette, sous la garde ; clé changée avec la forme des entrées |
| `tests/schema/stabilite-hydratation.test.ts` | 3 → 4 groupes de stress attendus, `EXACT_CASES` exigé | groupe « cas précis » ajouté ; aucun retiré |
| `tests/parcours/hors-ligne-codes.test.ts` 13 et 15 | plus de corps compressé par la route : Next retire `Content-Encoding` et compresse lui-même (lu dans next/dist), `compress: true` exigé ; lot de 48 h compressé comme par le serveur, sous 40 000 octets | changement cassant de Next 16 ; la mesure réelle reste e2e terrain n° 10 |
| `tests/schema/design1b-chargement.test.ts` | renforcé : chaque `<Link>` et `<Form>` de l'accueil en `prefetch={false}` | rouge sur l'ancien accueil |
| `e2e/lot13c1.responsive.spec.ts` | attend la fin du flux (plus aucun `div[hidden][id^="S:"]`) avant le contrôle strict | copie cachée du flux (React 19.3), rien de visible |
| `e2e/captures.spec.ts` | attend un titre non vide avant les contrôles ; crochet `beforeLoad` des écrans | métadonnées en flux ; journal de la vignette |
| `e2e/support/parcours.ts`, `scripts/e2e/invariants-run.ts` | heure du dernier passage à vide transmise ; seules les lignes déjà dues à cette heure (ou SENDING) sont une faute | invariant exact |
| `e2e/hydratation.responsive.spec.ts` | groupe « cas précis » (stress seulement) | consigne, point 2 |
| `.github/workflows/verify.yml` | étape responsive 40 → 50 min | groupes de stress : 1 701 à 2 159 s ; coupée à 2 408 s au run 845 |

Aucun `suppressHydrationWarning` ajouté (`tests/schema/stabilite-hydratation` le vérifie), aucun test retiré ni sauté,
aucun délai fixe ajouté, aucun budget ni seuil relevé.

### Runs de la reprise

| Run | Commit | Contenu | Résultat |
| --- | --- | --- | --- |
| 969 | 3f0e5abc5 | rapide (29 suites) + perf + responsive + stress | suites 29/29, responsive 0 défaut (295), stress 0 erreur, cas précis 0 ; budgets tenus ; mesure **faussée** (machine trop rapide, 3 tentatives) |
| 972 | fca3cfb48 | complet + stress | 694/694 ; responsive 0 défaut ; stress 0 ; **rouges** : lot hors ligne illisible (changement cassant), inscription pro (copie cachée du flux), accueil 88 |
| 977 | e0e237772 | complet + stress | 694/694 ; captures, fumée, terrain, responsive verts ; stress 0 ; **rouges** : recette acte 6 (invariant de la boîte d'envoi), accueil 89 |
| 979 | 091155816 | complet + stress | **entièrement vert** : 694/694 ; e2e vert (787 captures, emails, fumée, terrain, pwa, déconnexion, perf, recette) ; responsive 0 défaut (295) ; stress 0 ; budgets tenus ; mesure 91 / 91 / 90 |


## À lire en premier

### Versions

| Paquet | Avant | Après | Raison |
| --- | --- | --- | --- |
| next | 15.5.28 | **16.4.6** | décision du 28/11 ; dernière stable (`npm view next dist-tags` : `latest` = 16.4.6, `rc` 16.5.0-rc.0) |
| react, react-dom | 18.3.1 | 19.3.1 | Next 16 et ses types ; dernière stable (`latest`) |
| @types/react | 18.3.31 | 19.3.3 | React 19 |
| @types/react-dom | 18.3.7 | 19.3.0 | React 19 |
| eslint-config-next | 15.5.28 | 16.4.6 | même version que next |
| eslint | 8.57.1 | 9.39.5 | eslint-config-next 16 exige ESLint ≥ 9 ; ESLint 10 refusé par eslint-plugin-react 7.37.5, eslint-plugin-import 2.32.0 et eslint-plugin-jsx-a11y 6.10.2 (dépendance paire limitée à ^9, dernières versions publiées) |
| brace-expansion (transitive) | 1.1.18 ; 5.0.13 | 1.1.22 ; 5.1.0 | avis **élevé** GHSA-q2hr-2g5m-vwhr, déjà présent sur main ; `npm update brace-expansion`, dans les plages déclarées ; outillage de développement seulement (lint, Lighthouse) |
| CLI Supabase (CI) | 2.122.0 | 3.4.0 | version de Fallou (consigne) |
| Node (`engines`) | — | `>=20.9.0` | minimum de Next 16 ; la CI est en Node 22 (inchangé) |

React utilisé par les pages : l'App Router n'emploie pas le paquet `react` du projet mais la canary que Next embarque.
Next 15.5.28 embarquait `19.2.0-canary-0bdb9206-20250818` (défaut n° 418) ; Next 16.4.6 embarque
`19.3.0-canary-278794d7-20261002`, qui contient la correction (react #35494, issue #35210 fermée le 13/01/2026). Le paquet
`react` 19.3.1 sert aux types, aux tests sous Node (`renderToStaticMarkup`) et aux bibliothèques.

Avis de sécurité de Next (API GitHub `vercel/next.js/security-advisories`, lue le 28/11) : aucun ne touche 16.4.6 (tous
corrigés en ≤ 16.4.5). Au passage, la montée referme trois avis moyens qui touchaient 15.5.28 (GHSA-pc58-hwjq-p385,
GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, corrigés en 15.5.29 / 16.4.5). `npm audit` (lecture seule, jamais `fix`) après
la montée : 0 critique, 0 élevé, 1 modéré (postcss-selector-parser 6.1.4 via tailwindcss 3, hors consigne).

### Changements cassants de Next 16 et de React 19, un par un

Guide lu en entier : `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` (1 310 lignes, embarqué
dans le paquet 16.4.6). Codemod officiel **non lancé** : ses cinq transformations ne trouvaient rien à faire ici, ou pas ce
qu'il fallait (voir « middleware » et « next lint » ci-dessous). Chaque changement a été fait et relu à la main.

| Changement de Next 16 / React 19 | Ce dépôt | Traitement, fichiers |
| --- | --- | --- |
| Turbopack par défaut pour `next build` et `next dev` ; échec du build si une fonction `webpack` existe | `next.config.mjs` a une fonction `webpack` indispensable : chargeur `cn-classes` (table des classes, sans lui `cn` lève une erreur dans le navigateur), empreintes de 8 caractères, morceau `ui-base`, polyfill `Buffer` retiré, relevé des modules | `package.json` : `build` = `next build --webpack`, `dev` = `next dev --webpack` ; `scripts/dev/essai-start.mjs` : `build --webpack`. Comparaison Turbopack chiffrée plus bas (§ Poids) |
| `.next/app-build-manifest.json` n'est plus écrit (constante `APP_BUILD_MANIFEST` retirée) | lu par `scripts/js-budget.mjs` (budgets), `scripts/poids-rapport.mjs`, le job perf | `scripts/app-build-manifest.mjs` (nouveau) : greffon webpack qui le recrée avec le calcul exact de Next 15 (fonctions de Next lui-même : `getEntrypointFiles`, `getAppRouteFromEntrypoint`, `SYSTEM_ENTRYPOINTS`, même étape `PROCESS_ASSETS_STAGE_ADDITIONS`), branché dans `next.config.mjs` (navigateur, production). Mesure inchangée |
| `next lint` retiré ; `.eslintrc` remplacé par la configuration plate | `npm run lint` = `next lint && …` ; `.eslintrc.json` = `next/core-web-vitals` | `eslint.config.mjs` (nouveau, mêmes règles `core-web-vitals`) ; `.eslintrc.json` supprimé ; `lint` = `eslint app components lib && node scripts/design-anciens-noms.mjs` (dossiers que `next lint` lisait : app, pages, components, lib, src ; seuls trois existent) |
| eslint-plugin-react-hooks 7 (tiré par eslint-config-next 16) ajoute les règles du React Compiler | 283 erreurs dans du code non touché : set-state-in-effect 190, refs 65, purity 11, immutability 8, preserve-manual-memoization 5, static-components 4 | règles coupées dans `eslint.config.mjs` (raison écrite) : le React Compiler n'est pas activé, y répondre réécrirait des écrans. `rules-of-hooks` et `exhaustive-deps` gardées comme avant. Voir « À faire après » |
| API de requête synchrones retirées (`cookies`, `headers`, `params`, `searchParams`) | déjà asynchrones depuis Next 15 ; aucun `UnsafeUnwrapped` | rien ; le typecheck de la CI le confirme |
| `middleware` renommé `proxy` (déprécié, pas retiré) ; `proxy` ne tourne qu'en Node | `middleware.ts` tourne en edge (aucun `runtime`), lu par 25 suites (dont `tests/audit/cv12c-3-statique`, `tests/audit/cvcb-2-gardes`) | **gardé** : le guide met en garde contre le renommage aveugle d'un middleware edge ; le renommer changerait son exécution (edge → Node) et toucherait des suites d'audit. Avertissement de dépréciation au build, accepté. Voir « À faire après » |
| next/image : `dangerouslyAllowLocalIP` faux par défaut (refus d'optimiser une image servie par une adresse locale) | en CI et en développement, les affiches viennent de Supabase **local** (`http://127.0.0.1:54321`) | `next.config.mjs` : `dangerouslyAllowLocalIP` vrai **seulement** si `NEXT_PUBLIC_SUPABASE_URL` est sur la boucle locale ; faux avec le projet hébergé (production) |
| next/image : `minimumCacheTTL` 60 s → 4 h | toutes les écritures du stockage sont en `upsert: false` (`lib/events/poster-reencode.ts:110`, `app/api/account/avatar/route.ts:101`, `app/api/partner/upload/route.ts:98`, `app/api/partner/documents/upload/route.ts:79`) : une image remplacée change d'adresse | défaut accepté, aucun effet visible |
| next/image : `qualities` = `[75]`, `imageSizes` sans 16, `localPatterns` pour les requêtes, 3 redirections au plus | aucune prop `quality` ; aucune image locale avec requête ; le stockage ne redirige pas | rien |
| `revalidateTag` à deux arguments (l'appel à un argument « se comporte comme `{ expire: 0 }` », déprécié, refusé par les types) | deux appels : `lib/events/public-cache.server.ts:25`, `lib/lieux/cache-lieux.server.ts:16` (manqués à ma première recherche, sortie tronquée ; trouvés par le typecheck du run 843) | `revalidateTag(t, { expire: 0 })` : même comportement qu'en Next 15 (rien de périmé servi après une invalidation) ; `'max'` aurait servi une fiche périmée pendant le recalcul. `unstable_cache` reste disponible et inchangé |
| `next build` réécrit `tsconfig.json` (`jsx` obligatoirement `react-jsx`, `.next/dev/types/**/*.ts` dans `include`) | `jsx: preserve` | `tsconfig.json` écrit tel que Next 16 l'exige, pour que le typecheck de la CI voie la configuration de la construction ; suites de rendu sous tsx relancées : 7/7 |
| Routes parallèles : `default.js` obligatoire | aucune (`app/**/@*` absent) | rien |
| Images de métadonnées et `sitemap` à paramètres asynchrones | aucun fichier `opengraph-image`, `icon`, `sitemap` | rien |
| `scroll-behavior: smooth` plus remplacé pendant la navigation | aucun `smooth` global (`app/globals.css:784` met `auto` sous mouvement réduit) | rien |
| PPR expérimental, AMP, `serverRuntimeConfig`, `devIndicators`, `dynamicIO`, `useCache` retirés | aucun usage | rien |
| `next build` n'affiche plus `size` ni `First Load JS` | aucun script ne lit ce tableau (la mesure est `scripts/js-budget.mjs`) | rien |
| Node ≥ 20.9, TypeScript ≥ 5.1 | CI Node 22 ; TypeScript 5.x | `engines` ajouté |
| React 19 : `defaultProps` des fonctions, `findDOMNode`, `ReactDOM.render`, `JSX` global, `useRef()` sans argument retirés | aucun usage (recherche dans app, components, lib, hooks) | rien |

### Dépendances changées dans le verrou

41 entrées changées, 47 ajoutées, 27 retirées (chemins imbriqués compris ; 637 → 657 entrées). Tous viennent de la montée elle-même (next et ses
binaires `@next/swc-*`, React et `scheduler`, ESLint 9 et son outillage, typescript-eslint 8, Babel pour
eslint-plugin-react-hooks 7), sauf brace-expansion (avis élevé, ci-dessus). Liste complète en annexe A.

Verrou régénéré par **npm 10.9.9**, la version de la CI : le npm 11.6.2 du poste omettait `@emnapi/core` et
`@emnapi/runtime` et la CI refusait `npm ci` (runs 839 et 840, voir § Runs). `npm ci --dry-run` accepté par les deux.

### supabase/config.toml (CLI 3.4.0)

| Avant | Après | Sens |
| --- | --- | --- |
| `[inbucket]` (refusé par le CLI 3 : `removed_key`) | `[local_smtp]` | même serveur de courriels de test, mêmes clés, même port 54324 (API lue par `tests/audit/aud-19…` et `tests/parcours/lot9quater-comptes`) |
| `[auth.email] enable_signup = true` (déprécié, retiré en v4) | `[auth.email] enabled = true` | le fournisseur email lui-même (connexion par mot de passe) |
| `[auth.sms] enable_signup = false` (déprécié) | `[auth.sms] enabled = false` | le fournisseur téléphone, coupé comme avant |

L'inscription publique reste coupée par `[auth] enable_signup = false` (inchangé). Preuve sans aucune base distante,
`supabase config validate` du CLI 3.4.0 (local, ne lit ni le réseau ni les fichiers `.env`) :

```
avant  : {"valid":false, "errors":[{"code":"removed_key","key":"inbucket","help":"rename [inbucket] to [local_smtp]","line":93}],
          "warnings":[{"code":"deprecated_key","key":"auth.email.enable_signup","help":"use auth.email.enabled instead","line":210},
                      {"code":"deprecated_key","key":"auth.sms.enable_signup","help":"use auth.sms.enabled instead","line":251}],
          "message":"supabase\\config.toml has 1 problem"}                                                  code=1
après  : {"schema_version":1,"valid":true,"complete":true,"file":"supabase\\config.toml","format":"toml","remotes":[],
          "unknown_values":7,"deferred":[],"errors":[],"warnings":[],"message":"supabase\\config.toml is valid"}  code=0
```

(`unknown_values: 7` = les `env(…)` du fichier, non lus sans `--resolve-env`.) Et en CI : `supabase start` du CLI 3.4.0
(runs 843 et 845) : pile démarrée, migrations appliquées depuis zéro, 44 puis 51 suites vertes sur cette base.

CI : `supabase/setup-cli` 2.122.0 → 3.4.0. Guides `docs/deploiement-projet-neuf.md` et `docs/essai-local.md` :
`supabase@3.4.0`, `--remote` au lieu de `--linked` (déprécié en 3.x).

### Tests modifiés (et pourquoi)

| Fichier | Changement | Raison |
| --- | --- | --- |
| `tests/schema/poids-cn.test.ts` | `pkg.scripts.dev` attendu `'next dev --webpack'` au lieu de `'next dev'` | l'intention du test (« dev lance next dev sans Turbopack ») est inchangée ; Turbopack devient le défaut de `next dev` en 16, webpack se demande par `--webpack` |
| `e2e/hydratation.responsive.spec.ts` | les trois groupes de stress comptent les morceaux de page retardés, l'impriment et exigent au moins un (`expect(delayed).toBeGreaterThan(0)`) | un groupe qui ne retarde rien (noms de fichiers changés par la construction) passerait au vert sans rien prouver ; aucune assertion existante changée |

`tests/audit/` et `tests/audit-auth/` : aucun changement. Aucun `suppressHydrationWarning` ajouté, aucun « retry », aucun
délai fixe.

## Preuve : l'erreur n° 418 disparaît

Rouge sur main (docs/stabilite-rapport.md, § 2.3) : branche `stabilite/hydratation-preuve` = main `f7bf7ad94` + la spec,
**aucun correctif**, run 809 (`8854ef4e2`, id 46122540801) :

```
[hydratation] page tardive · clair · 390 px : 36 chargements, 1 en échec
[hydratation] ÉCHEC clair · 390 px · fiche-ce-soir (anonyme) · morceaux de page retardés de 2500 ms · chargement 3/3 :
  exception sur /events/5f003f37-… : Error: Minified React error #418; … args[]=HTML …
```

Vert sur la branche, mêmes groupes (ligne `ci-hydratation: stress`) — **un run sur les trois demandés** ; les deux
autres n'ont pas été lancés à cause de l'arrêt :

```
run 845 (fba8bd8dd, id 46191917464), responsive.log :
[hydratation] flux retardé · clair · 390 px : 36 chargements, 0 en échec, 96 morceau(x) de page retardé(s)
[hydratation] flux retardé · clair · 1440 px : 36 chargements, 0 en échec, 96 morceau(x) de page retardé(s)
[hydratation] flux retardé · sombre · 390 px : 36 chargements, 0 en échec, 96 morceau(x) de page retardé(s)
[hydratation] flux retardé · sombre · 1440 px : 36 chargements, 0 en échec, 96 morceau(x) de page retardé(s)
[hydratation] rechargements répétés · clair · 1440 px : 72 chargements, 0 en échec, 408 morceau(x) de page retardé(s)
[hydratation] rechargements répétés · clair · 390 px : 72 chargements, 0 en échec, 408 morceau(x) de page retardé(s)
[hydratation] rechargements répétés · sombre · 390 px : 72 chargements, 0 en échec, 408 morceau(x) de page retardé(s)
[hydratation] page tardive · clair · 390 px : 36 chargements, 0 en échec, 192 morceau(x) de page retardé(s)
[hydratation] page tardive · clair · 1440 px : 36 chargements, 0 en échec, 192 morceau(x) de page retardé(s)
[hydratation] page tardive · sombre · 390 px : 36 chargements, 0 en échec, 192 morceau(x) de page retardé(s)
[hydratation] page tardive · sombre · 1440 px : 36 chargements, 0 en échec, 192 morceau(x) de page retardé(s)
[hydratation] rechargements répétés · sombre · 1440 px : 72 chargements, 0 en échec, 408 morceau(x) de page retardé(s)
Total : 576 chargements, 0 erreur d'hydratation (run 809 sur main : un n° 418 sur 36 chargements « page tardive »)
```

L'étape responsive du run 845 est rouge pour une autre raison : sa limite de 40 minutes (`timeout-minutes: 40`) a coupé
les captures après 2 408 s, avec 183 tests réussis et 0 en échec ; les groupes de stress allongent l'étape.

## Poids JavaScript, route par route, et constructeur retenu

Octets gzip (niveau 9) du premier chargement, layout compris (`scripts/js-budget.mjs`, mesure inchangée) :

| Route | Budget | Next 15.5.28 (run 834, main) | Next 16 webpack (run 845) | écart | Next 16 Turbopack (run 846) | écart |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 226 342 | 215 741 | **244 169** | +28 428 | **247 210** | +31 469 |
| /events/[id] | 233 316 | 225 589 | **254 510** | +28 921 | **254 716** | +29 127 |
| /tickets | 250 417 | 240 632 | **269 100** | +28 468 | **269 982** | +29 350 |
| /controller/scanner | 234 911 | 225 412 | **253 212** | +27 800 | **261 770** | +36 358 |
| /billet/hors-ligne | 224 268 | 214 355 | **242 832** | +28 477 | **245 960** | +31 605 |
| /explore | 235 712 | 226 368 | **254 429** | +28 061 | **257 213** | +30 845 |

Toutes les cases en gras dépassent leur budget : webpack de 17 827 à 21 194 octets au-dessus, Turbopack de 19 565 à 26 859.
Pour Turbopack, la mesure compte, comme Next 16 lui-même (`next/dist/build/route-bundle-stats.js`), `rootMainFiles` et tous
les segments de la page (layout, error, template, not-found, global-error, page) ; branche jetable `deps/next16-turbopack`.

D'où vient la hausse (webpack, code commun à toutes les routes, relevé de `scripts/poids-rapport.mjs`, run 639 sous Next 15
contre run 845) : **197 390 → 226 487 octets (+29 097)**.

```
  29 739 →  48 801 (+19 062)  next/client/components   (nouveau routeur de Next 16, dont :)
       0 →   9 497            …/client/components/segment-cache/cache.js
       0 →   6 413            …/client/components/segment-cache/scheduler.js
       0 →   4 844            …/client/components/render-tree.js
  54 978 →  64 575  (+9 597)  next/compiled/react-dom  (canary 19.2.0-…-20250818 → 19.3.0-…-20261002, celle qui corrige la n° 418)
   4 694 →   4 512    (−182)  components/layout/AppLayout.tsx   (code de l'application : inchangé)
```

Aucun réglage de Next 16 ne retire le nouveau routeur (préchargement par segments). Constructeur retenu si le lot reprend :
**webpack** (un peu plus léger, construction et mesure identiques à aujourd'hui, preuve d'hydratation valable ; Turbopack
ignore la fonction `webpack` de `next.config.mjs` et casse la connexion, voir § Runs).

## Mesure mobile

Lighthouse mobile, médiane de 5 passages (seuil 90), même script :

| Page | Next 15 (run 834) | Next 16 webpack (run 845) | Next 16 Turbopack (run 846) |
| --- | --- | --- | --- |
| Accueil | 95 — TBT 253 ms, 424,6 Ko | 93 — TBT 318 ms, 450,0 Ko | 96 — TBT 224 ms, 429,2 Ko |
| Fiche « ce soir » | 95 — TBT 252 ms, 345,4 Ko | 90 — TBT 362 ms, 370,8 Ko | 96 — TBT 181 ms, 346,1 Ko |
| Mes billets | 92 — TBT 358 ms, 405,4 Ko | **89** — TBT 445 ms, 374,0 Ko | non mesurée (connexion impossible) |

En webpack, le temps de blocage (TBT) monte de 65 à 110 ms sur les trois pages et Mes billets passe sous le seuil. Ce
n'est pas l'écart d'un point qu'on relance (décision du 19/11) : les trois pages baissent ensemble, avec le poids.
Turbopack bloque moins le processeur malgré plus d'octets, mais il dépasse les budgets et la connexion y est cassée.

## Captures comparées

Non faites : il faut le run complet, que l'arrêt empêche. Les 24 captures de référence du run 834 (accueil,
fiche en cours, Explorer, Mes billets, tableau de bord de la partenaire, accueil de l'administration ; mobile et ordinateur,
clair et sombre) sont sauvegardées hors du dépôt, car ci-results ne garde les captures que des 5 derniers runs.

## Runs

| Run | Commit | Contenu | Résultat |
| --- | --- | --- | --- |
| 839 / 840 | 906329299 / 073105646 | premier essai ; Turbopack | rouges en 1 s à `npm ci` : verrou écrit par npm 11.6.2, refusé par le npm 10.9.9 de la CI (« Missing: @emnapi/core@1.11.3, @emnapi/runtime@1.11.3 from lock file ») → verrou régénéré par npm 10.9.9 (2a41dce80) |
| 843 | 2a41dce80 | rapide + responsive + stress + perf | CLI 3.4.0 démarré ; lint 0 erreur ; **44/44 suites** ; rouge au typecheck (`revalidateTag` à un argument ×2), donc construction refusée → fba8bd8dd |
| 844 | 40d0726af | Turbopack | même typecheck rouge ; compilation Turbopack 32,7 s (webpack : 49 s) |
| 845 | fba8bd8dd | rapide (51 suites) + responsive + stress + perf | typecheck, lint, **51/51 suites** ; **0 erreur d'hydratation sur 576 chargements de stress** ; responsive coupé par sa limite de 40 min (183 réussis, 0 échec) ; **poids : 6 routes au-dessus du budget** ; mesure mobile 93 / 90 / **89** |
| 846 | c1ad01cdf | Turbopack, perf seul | **poids : 6 routes au-dessus du budget** ; accueil 96, fiche 96 ; connexion des 11 rôles impossible (`locator.fill: Timeout 15000ms exceeded` sur le formulaire), Mes billets non mesurée ; cause non cherchée (Turbopack déjà hors budget) |

## Décision à prendre (vous)

1. **Relever les six budgets d'environ 29 Ko** (la hausse vient de Next, pas de l'application), **et** accepter Mes
   billets à 89 ou la reprendre. Je ne le fais pas sans votre décision (consigne : budgets jamais relevés).
2. **Regagner ces octets d'abord, dans un lot à part, puis reprendre celui-ci.** La piste la plus grosse, dans le code
   commun : le client Supabase est chargé sur toutes les pages (`@supabase/auth-js` 24 908, `storage-js` 7 612,
   `postgrest-js` 7 320, `realtime-js` 7 081, `phoenix` 3 859 octets gzip au run 845, soit environ 50 Ko). Le charger
   après l'affichage (« Supabase paresseux », déjà évoqué au design 1b) couvrirait largement la hausse. C'est un
   changement fonctionnel, donc hors de ce lot.
3. **Rester en Next 15.5** : la n° 418 reste (la canary de la dernière 15.x, 15.5.29, a le défaut), et trois avis de
   sécurité moyens restent ouverts sur 15.5.28 (corrigés en 15.5.29).

La branche reste prête : tout le reste de la montée est fait et vert ; seuls le poids et la mesure de Mes billets bloquent.

**Décision du 28/11** : budgets non relevés, pas de maintien en Next 15. Un lot « poids 2 » regagne d'abord **au moins
30 Ko par route sur main** ; ce lot reprend ensuite par-dessus, **en webpack**.

## Reprise

État laissé : branche `deps/next16` (bf2922e4e) gardée sur le dépôt, non fusionnée. Branche jetable
`deps/next16-turbopack` supprimée (locale et distante). Worktree `event-village-next16` et son `node_modules` retirés.
Les 24 captures de référence du run 834 (main `cda1ff47a`) sont gardées hors du dépôt dans
`C:\Users\DELL\Documents\sauvegarde-event-village\next16-captures-reference-run834\` : accueil, fiche-en-cours,
explorer-concerts, mes-billets, partenaire-tableau-de-bord, admin-accueil-a-faire ; `__mobile__` et `__ordinateur__`,
`__clair` et `__sombre`.

Fait et à ne pas refaire : inventaire et changements cassants (§ À lire en premier), montée des paquets, configuration
ESLint, `next.config.mjs` (greffon du manifeste de mesure, images locales), `revalidateTag`, `tsconfig.json`,
`config.toml` et CLI 3.4.0, compteur des groupes de stress, run de preuve n° 1 (run 845 : 0 erreur sur 576
chargements), comparaison Turbopack (écartée).

Ce qu'il restera à faire, dans l'ordre :

1. **Repartir de main après la fusion du lot « poids 2 »** : nouveau worktree sur `deps/next16`, fusion de main dans la
   branche. En cas de conflit sur `package.json` ou `package-lock.json` : garder les versions de cette branche, puis
   régénérer le verrou par `npx -y npm@10.9.9 install` (version de la CI), et contrôler `npm ci --dry-run --ignore-scripts`
   avec npm 10.9.9 et avec le npm du poste. `npm ci` dans le worktree, son propre `node_modules`, sans jonction.
2. **Poids et mesure, avant toute preuve** : un run rapide avec `ci-perf: oui`. Il faut les six routes dans leur budget
   (en webpack, `build` = `next build --webpack`) et la mesure mobile ≥ 90 sur les trois pages. Sinon, arrêt et chiffres
   route par route, comme cette fois.
3. **Runs de preuve n° 2 et n° 3** (le n° 1 est le run 845) : runs rapides avec `ci-responsive: oui` et
   `ci-hydratation: stress`, 0 erreur d'hydratation attendue, et dans chaque groupe un nombre de morceaux retardés non nul
   (lignes `[hydratation] … morceau(x) de page retardé(s)` de `responsive.log`). Attention : l'étape responsive a une limite
   de 40 minutes, et le run 845 a été coupé à 2 408 s pendant les captures (183 réussis, 0 échec). Il faut donc soit lancer
   le stress sans `ci-captures`, soit allonger cette limite (changement de `.github/workflows/verify.yml`, à signaler).
4. **Run complet entièrement vert** : commit de tête sans ligne `ci-rapide`, au plus deux runs complets en même temps
   (`runs?status=in_progress` avant de pousser). Suites, e2e de toutes les phases, responsive 0 défaut et 0 erreur
   d'hydratation, captures, budgets, mesure mobile.
5. **Comparaison des captures** : celles du run complet face aux 24 de référence ci-dessus, mêmes noms
   (`runs/<n>-<id>/captures/<nom>.png` sur ci-results, à télécharger dès la fin du run : ci-results ne garde les captures
   que des 5 derniers runs). Toute différence visible est à signaler. Si le lot « poids 2 » a changé un de ces écrans,
   prendre aussi pour référence les captures du run complet de main après sa fusion.
6. **Propositions de fluidité** (rien d'activé dans ce lot), classées par valeur : transitions de vue de React
   (`<ViewTransition>`, actives sans réglage depuis Next 16.3), `<Activity>` (garder l'état d'un onglet caché),
   `useEffectEvent`, rendu partiel (`cacheComponents`), préchargement par segments (déjà actif, à mesurer), React
   Compiler (avec les 283 constats ESLint coupés ici).
7. **Rapport** : compléter les sections Preuve (3 runs), Poids, Mesure, Captures et Runs ; remplacer l'en-tête « ARRÊT » ;
   puis supprimer la branche `stabilite/hydratation-preuve` si vous le voulez, et retirer le worktree et son
   `node_modules`.

## À faire après la fusion (si elle a lieu)

- `node_modules` de `event-village-recette` à refaire par `npm ci` quand plus aucune jonction n'y pointe (la session du
  lot 12e-1 en a une).
- Procédure `db push` de Fallou (CLI 3.4.0, plus aucune retouche de `config.toml`) :

```
npx -y supabase@3.4.0 config validate                  # doit répondre « config.toml is valid », sans avertissement
npx -y supabase@3.4.0 db push --remote --dry-run       # liste exactement les migrations attendues
npx -y supabase@3.4.0 db push --remote
```

  Attention : en 3.x, `db push` **sans** `--remote` vise la base **locale** ; `--linked` marche encore mais est déprécié
  (avertissement, retiré en v4). Sur ce poste, la variable utilisateur `SUPABASE_ACCESS_TOKEN` pointe vers un autre
  compte : préfixer chaque commande par `env -u SUPABASE_ACCESS_TOKEN` (Git Bash).
- Lots à part : middleware → proxy (exécution edge → Node, 25 suites à relire) ; règles du React Compiler (283 constats)
  si le compilateur est un jour activé ; trois `window.location.assign` signalés par la nouvelle règle de Next
  (`app/partner/register/page.tsx:439`, `components/admin/AdminStepUpGate.tsx:198` et `:237`) ; trois directives
  `eslint-disable` devenues inutiles (`BookingPanel.tsx:101`, `DayStrip.tsx:35`, `KpiCard.tsx:82`) ; limite de l'étape
  responsive (40 min) trop courte avec les groupes de stress.
- Propositions de fluidité (transitions de vue, `Activity`, rendu partiel) : à écrire quand le lot reprendra.

## Annexe A — paquets du verrou, avant → après

Entrées du verrou (chemins imbriqués compris) : 637 → 657.

Changés (41) :

- @eslint/eslintrc : 2.1.4 → 3.3.7
- @eslint/js : 8.57.1 → 9.39.5
- @next/env : 15.5.28 → 16.4.6
- @next/eslint-plugin-next : 15.5.28 → 16.4.6
- @next/swc-darwin-arm64 : 15.5.28 → 16.4.6
- @next/swc-darwin-x64 : 15.5.28 → 16.4.6
- @next/swc-linux-arm64-gnu : 15.5.28 → 16.4.6
- @next/swc-linux-arm64-musl : 15.5.28 → 16.4.6
- @next/swc-linux-x64-gnu : 15.5.28 → 16.4.6
- @next/swc-linux-x64-musl : 15.5.28 → 16.4.6
- @next/swc-win32-arm64-msvc : 15.5.28 → 16.4.6
- @next/swc-win32-x64-msvc : 15.5.28 → 16.4.6
- @sentry/bundler-plugins/node_modules/brace-expansion : 5.0.13 → 5.1.0
- @swc/helpers : 0.5.15 → 0.5.23
- @types/react : 18.3.31 → 19.3.3
- @types/react-dom : 18.3.7 → 19.3.0
- @typescript-eslint/eslint-plugin : 7.2.0 → 8.74.0
- @typescript-eslint/parser : 7.2.0 → 8.74.0
- @typescript-eslint/scope-manager : 7.2.0 → 8.74.0
- @typescript-eslint/type-utils : 7.2.0 → 8.74.0
- @typescript-eslint/types : 7.2.0 → 8.74.0
- @typescript-eslint/typescript-estree : 7.2.0 → 8.74.0
- @typescript-eslint/typescript-estree/node_modules/brace-expansion : 2.1.4 → 5.1.0
- @typescript-eslint/typescript-estree/node_modules/minimatch : 9.0.3 → 11.0.9
- @typescript-eslint/utils : 7.2.0 → 8.74.0
- @typescript-eslint/visitor-keys : 7.2.0 → 8.74.0
- acorn : 8.18.0 → 8.19.0
- brace-expansion : 1.1.18 → 1.1.22
- eslint : 8.57.1 → 9.39.5
- eslint-config-next : 15.5.28 → 16.4.6
- eslint-plugin-react-hooks : 5.2.0 → 7.1.1
- eslint-scope : 7.2.2 → 8.4.0
- espree : 9.6.1 → 10.4.0
- file-entry-cache : 6.0.1 → 8.0.0
- flat-cache : 3.2.0 → 4.0.1
- js-yaml : 4.3.1 → 4.3.2
- next : 15.5.28 → 16.4.6
- react : 18.3.1 → 19.3.1
- react-dom : 18.3.1 → 19.3.1
- scheduler : 0.23.2 → 0.28.0
- ts-api-utils : 1.4.3 → 2.5.0

Ajoutés (47) : @babel/code-frame 7.29.7, @babel/compat-data 7.29.7, @babel/core 7.29.16, @babel/generator 7.29.16, @babel/helper-compilation-targets 7.29.13, @babel/helper-compilation-targets/node_modules/lru-cache 5.1.1, @babel/helper-globals 7.29.7, @babel/helper-module-imports 7.29.7, @babel/helper-module-transforms 7.29.16, @babel/helper-string-parser 7.29.15, @babel/helper-validator-identifier 7.29.7, @babel/helper-validator-option 7.29.7, @babel/helpers 7.29.16, @babel/parser 7.29.15, @babel/template 7.29.7, @babel/traverse 7.29.16, @babel/types 7.29.15, @eslint/config-array 0.21.2, @eslint/config-helpers 0.4.2, @eslint/core 0.17.0, @eslint/object-schema 2.1.7, @eslint/plugin-kit 0.4.1, @humanfs/core 0.19.2, @humanfs/node 0.16.8, @humanfs/types 0.15.0, @humanwhocodes/retry 0.4.3, @jridgewell/remapping 2.3.5, @next/eslint-plugin-next/node_modules/@eslint-community/eslint-utils 4.9.1, @types/estree 1.0.11, @typescript-eslint/eslint-plugin/node_modules/ignore 7.0.17, @typescript-eslint/project-service 8.74.0, @typescript-eslint/tsconfig-utils 8.74.0, @typescript-eslint/typescript-estree/node_modules/balanced-match 4.0.4, @typescript-eslint/visitor-keys/node_modules/eslint-visitor-keys 5.0.1, convert-source-map 2.0.0, eslint-config-next/node_modules/globals 16.4.0, eslint/node_modules/eslint-visitor-keys 4.2.1, espree/node_modules/eslint-visitor-keys 4.2.1, gensync 1.0.0-beta.2, globals 14.0.0, hermes-estree 0.25.1, hermes-parser 0.25.1, jsesc 3.1.0, json5 2.2.3, typescript-eslint 8.74.0, yallist 3.1.1, zod-validation-error 4.0.2.

Retirés (27) : @eslint/eslintrc/node_modules/globals 13.24.0, @humanwhocodes/config-array 0.13.0, @humanwhocodes/object-schema 2.0.3, @rushstack/eslint-patch 1.16.1, @types/prop-types 15.7.15, @types/semver 7.8.0, @typescript-eslint/eslint-plugin/node_modules/semver 7.8.5, @typescript-eslint/utils/node_modules/semver 7.8.5, @ungap/structured-clone 1.3.3, array-union 2.1.0, dir-glob 3.0.1, eslint/node_modules/doctrine 3.0.0, eslint/node_modules/globals 13.24.0, fs.realpath 1.0.0, glob 7.2.3, globby 11.1.0, graphemer 1.4.0, inflight 1.0.6, is-path-inside 3.0.3, once 1.4.0, path-is-absolute 1.0.1, path-type 4.0.0, rimraf 3.0.2, slash 3.0.0, text-table 0.2.0, type-fest 0.20.2, wrappy 1.0.2.
