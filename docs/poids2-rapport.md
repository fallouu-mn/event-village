# Lot « poids 2 » — faire de la place pour Next 16 (et mettre Mes billets à l'abri)

Branche `poids/lot2`, partie de `main` à `e916d008c` (lot « avis » phase 2 déjà fusionné). Worktree `event-village-poids2`,
`node_modules` en jonction vers `event-village-recette` (jonction et worktree retirés après la fusion). Aucune migration, aucune dépendance ajoutée,
montée ni retirée (`package.json` et `package-lock.json` inchangés). Aucune construction locale : la CI construit.

> **Fusionné dans main (`f77d925b5`), run complet de main 962.** Fusion `--no-ff` de `poids/lot2` à `664ae2c19` (run
> complet 958 de la branche), décision de Fallou du 01/12 : le rouge du test responsive du 13c-1 « inscription pro avec
> code » (`e2e/lot13c1.responsive.spec.ts:87`, champ `#partenaire-code-invitation` en double, page identique à `main`,
> déjà rouge sur `main` au run 928) est accepté comme famille de l'erreur d'hydratation de Next 15. Aucune migration :
> rien à ajouter au manifeste. Branches `poids/*` gardées.
>
> **Run complet de main 962** (`f77d925b5`) : 691/692 suites (4 lots), typecheck, lint, budgets (/ 152 951, fiche
> 161 349, Mes billets 176 869, scanner 162 082, hors ligne 151 681, Explorer 163 629 octets), mesure mobile
> **94 / 95 / 96** (tentative 1, valide), e2e vert (fumée, terrain dont le n° 17, PWA, déconnexion, recette) sauf les
> rouges ci-dessous, **acceptés par Fallou le 01/12, sans relance ; le lot Next 16 les reprend** :
> - capture `pilotage-apercu` (mobile clair) : rouge permis, connu ;
> - `tests/parcours/l12a-commandes.test.ts`, « suivi en étapes » : « le code n'est jamais rendu par la route » — le code
>   de retrait (4 chiffres, tiré au hasard) est cherché dans toute la réponse JSON de `/api/orders/<id>`, qui contient
>   des dates et des identifiants : coïncidence probable ; le lot ne touche ni `app/api`, ni `lib/orders`, ni ce test ;
> - responsive, carte B « arrêt de vente d'une catégorie : l'Explorer suit en moins de 5 s » : prix toujours affiché
>   après 65 s, rouge intermittent connu de la carte B ;
> - responsive, `tables-reservations` (client, clair, 360 px) : erreur React n° 418 sur `/tables/reservations` — même
>   famille que celle d'Explorer, sur une autre page ; elle sortait plus souvent sur `poids/lot2` que sur les autres
>   branches (§ 14), le lot peut y contribuer.
>
> **État avant la fusion (01/12) : ARRÊT avant la fusion.** Recherche de la cause des rouges du run 930 en deux tentatives
> (§ 14.4) : cause trouvée et corrigée pour la fumée (code dynamique abandonné à l'arrivée de la session), non trouvée
> pour la capture du billet en vignette → **repli sur l'option B** (annonce dès l'effet, code du run 911). Run complet
> **958** : tout vert sauf la capture « pilotage » (permise) et le test responsive du 13c-1 « inscription pro avec code »
> (déjà rouge sur `main` au run 928), rouge deux fois (955, 958) → arrêt, décision attendue. L'option A reviendra, avec
> sa cause corrigée, après Next 16.
>
> **État précédent : terminé, non fusionné.** **Run complet 877 (`a813aaea3`, `main` 28e428dab fusionné) entièrement vert** :
> 669/669 suites (4 lots), typecheck, lint, e2e de toutes les phases (783 captures, fumée, terrain dont le n° 13 « réseau
> coupé », PWA, déconnexion, connexion-course, recette), contrôle responsive 198 résultats / 0 défaut et 0 erreur
> d'hydratation, budgets, mesure mobile **97 / 94 / 96** dès la tentative 1. Deux runs complets rouges avant lui (870, 874),
> expliqués au § 10.

## À lire en premier

**Objectif dépassé de plus du double : de −63 262 à −64 828 octets gzip par route** (objectif : −30 000), sans rien
retirer à l'écran ni aux fonctions. Mesure mobile **97 / 94 / 96** au run complet final (Mes billets : visée 94
atteinte, passages 94 à 98, médiane 96 ; 95 au run complet précédent). Avec Next 16 (preuve), les six routes tiennent leurs budgets avec **42 913 à 44 820
octets de marge** (exigé : 5 000).

| Route | Budget | Avant (run 834) | Après (run complet 877) | Gain | Marge après |
|---|---:|---:|---:|---:|---:|
| `/` | 226 342 | 215 741 | **152 362** | **−63 379** | 73 980 |
| `/events/[id]` | 233 316 | 225 589 | **160 761** | **−64 828** | 72 555 |
| `/tickets` | 250 417 | 240 632 | **176 242** | **−64 390** | 74 175 |
| `/controller/scanner` | 234 911 | 225 412 | **161 495** | **−63 917** | 73 416 |
| `/billet/hors-ligne` | 224 268 | 214 355 | **151 093** | **−63 262** | 73 175 |
| `/explore` | 235 712 | 226 368 | **163 042** | **−63 326** | 72 670 |

**Ce qui a changé**
1. **Client Supabase chargé seulement quand il sert, après l'affichage** (≈ −59 550 par route) : la session est lue dans
   son cookie sans la bibliothèque, un relais garde exactement le contrat d'événements d'`AuthProvider` (écouteur inchangé
   mot pour mot), le client arrive après l'affichage (session, temps réel) ou au geste (connexion). § 2.
2. **Modules en double entre le layout et les pages** rangés une seule fois (−3 683 à −5 400). Cause des +1 047 octets de
   la fiche au 12d : un morceau partagé créé au 12d recopiait `Toast`, `IconButton` et `human-message` dans la fiche. § 3.
3. **Mes billets** : la création du client passe au tour suivant de son chargement, la tâche longue de Supabase tombe de
   114 à 64 ms (TBT). § 5.

**Risques** : la session (piste 1). Rien n'accorde de droit côté navigateur, et chaque exigence de sécurité est tenue
et testée (§ 6), mais ce lot doit avoir sa contre-vérification, comme prévu. Différences visibles, sans effet sur les
droits : l'indicateur « Connexion… » du temps réel dure jusqu'au chargement du client ; un onglet de visiteur voit une
connexion faite ailleurs au retour sur l'onglet. Captures des six pages : aucune différence (§ 9).

**Tests modifiés : aucun** (assertions comprises ; `tests/audit/` et `tests/audit-auth/` intacts). Ajoutés :
`poids2-supabase`, `poids2-doublons`, e2e terrain n° 13 (réseau coupé). **À signaler** : `'poids/**'` ajouté aux branches
de `verify.yml` ; anciens noms de couleur remplacés (alias exacts) dans les 4 écrans de connexion touchés.

**Budgets : non relevés.** Proposition (non appliquée) : les **baisser une fois Next 16 fusionné**, à son poids + 10 000
(≈ `/` 192 000, fiche 200 400, Mes billets 215 600, scanner 200 100, hors ligne 190 400, Explorer 202 400). Les baisser
dès maintenant au poids de Next 15 bloquerait la montée en Next 16 (+28 620 à +29 642 octets, § 8).

## 1. Inventaire chiffré (run 853, code de `main` e916d008c)

Mesure : `scripts/js-budget.mjs` (gzip niveau 9 des fichiers .js distincts de `/layout` ∪ `/template` ∪ la page),
inchangée ; relevé des modules : `scripts/poids-rapport.mjs` (job `perf`, `EV_ANALYSE_POIDS=1`), estimation par module.

### 1.1 Budgets de départ

| Route | Budget | Run 834 (référence de la consigne) | Run 853 (`main` e916d008c) | Marge au run 853 |
|---|---:|---:|---:|---:|
| `/` | 226 342 | 215 741 | 215 771 | 10 571 |
| `/events/[id]` | 233 316 | 225 589 | 225 643 | 7 673 |
| `/tickets` | 250 417 | 240 632 | 240 689 | 9 728 |
| `/controller/scanner` | 234 911 | 225 412 | 225 486 | 9 425 |
| `/billet/hors-ligne` | 224 268 | 214 355 | 214 385 | 9 883 |
| `/explore` | 235 712 | 226 368 | 226 398 | 9 314 |

Entre 834 et 853 : +30 à +57 octets (fusion du lot « avis », code commun).

### 1.2 Code commun à toutes les routes : 197 894 octets gzip (92 % du premier chargement de l'accueil)

| Poste (estimation gzip par paquet) | Octets | Remarque |
|---|---:|---|
| `next/compiled/react-dom` | 54 978 | React, indispensable |
| `next/client/components` (routeur) | 29 739 | Next, indispensable (+19 062 en Next 16) |
| **Client Supabase** : `@supabase/auth-js` 25 076, `storage-js` 7 730, `postgrest-js` 7 433, `realtime-js` 7 191, `phoenix` 3 919, `ssr` 2 959, `supabase-js` 2 655, `tslib` 1 231, `iceberg-js` 1 199, `functions-js` 1 186, `cookie` 837 | **≈ 61 400** | **rien de ce qui s'affiche au premier chargement n'en dépend** → piste 1 |
| `components/ui` (Button, cn et sa table, Toast…) | 8 464 | |
| `components/layout` (coquille) | 6 858 | |
| `next/client`, `next/shared/lib`, RSC, `react`, `scheduler` | ≈ 18 100 | Next |
| `lucide-react` (26 icônes de la coquille) | 2 976 | importées une à une (`optimizePackageImports`) |
| `components/notifications` (cloche) | 2 579 | rendue aussi pour les visiteurs |
| `components/providers` (AuthProvider, ThemeProvider) | 2 347 | |
| runtime webpack | ≈ 3 200 | |
| reste (lib/*, hooks) | ≈ 5 000 | |

### 1.3 Part propre de chaque route (hors code commun)

| Route | Octets | Plus gros modules |
|---|---:|---|
| `/` | 17 877 | `app/page` 3 767, morceaux de cartes et de découverte |
| `/events/[id]` | 27 749 | `EventTicketing` 6 726, `next/image` 3 666, `payment-client` 2 093 |
| `/tickets` | 42 795 | portefeuille 13 861, page 11 031, QR 4 135 |
| `/controller/scanner` | 27 592 | page 16 043, morceau du contrôle 8 502 |
| `/billet/hors-ligne` | 16 491 | page 10 505, QR 5 986 |
| `/explore` | 28 504 | page 10 958 |

### 1.4 Pistes classées

| # | Piste | Gain estimé par route | Risque | Décision |
|---|---|---:|---|---|
| 1 | Client Supabase hors du premier chargement | ≈ 50 000 à 61 000 | élevé (session) → contre-vérification | **appliquée** (§ 2) |
| 2 | Modules en double layout / page | 1 913 à 3 367 | faible (découpe des morceaux) | **appliquée** (§ 3) |
| 3 | Cloche des notifications chargée plus tard | ≈ 2 600 | moyen (coquille visible par tous) | non appliquée (§ 4) |
| 4 | Menu du compte au premier geste | ≈ 1 100 | moyen (porte « Se déconnecter ») | non appliquée (§ 4) |
| 5 | Cible des navigateurs (`browserslist`) | ≈ 600 + réécritures | décision de produit | non appliquée (§ 4) |
| 6 | zod, dates | 0 | — | rien à faire : zod (26 285) n'est dans le premier chargement d'aucune route budgétée |
| 7 | Police | 0 | — | une seule police locale (woff2 variable), déjà en `display: swap` |

## 2. Piste 1 — client Supabase chargé seulement quand il sert

### 2.1 Constat

`components/providers/AuthProvider.tsx` (monté par `app/layout.tsx` pour toutes les pages) importait `getBrowserClient`
de `lib/supabase/client.ts`, donc `@supabase/ssr` et toute la bibliothèque, dans le JavaScript de chaque page. Au premier
chargement, le client ne servait qu'à lire la session (cookie `sb-<projet>-auth-token`) et à s'abonner à ses événements ;
le profil et les rôles viennent déjà du serveur (`/api/auth/me`). Le temps réel (cloche, Mes billets, fiche, accueil,
Explorer, scanner) et les écrans de connexion l'importaient aussi, statiquement.

### 2.2 Ce qui a changé

- **`lib/supabase/browser.ts`** : un seul `import()` de `lib/supabase/client.ts` pour toute l'application (morceau
  `ev-supabase`), `loadBrowserClient()`, `peekBrowserClient()`, `onBrowserClientReady()`, `afterDisplay()` (moment libre
  après l'affichage, jamais pendant le premier écran utile d'une page `[data-ev-hold-warm]`, relancé au retour du réseau).
  `lib/supabase/env.ts` porte l'adresse et la clé publique, sans dépendance.
- **`lib/auth/cookie-session.ts`** : la session lue dans le cookie, exactement comme `@supabase/ssr` la relit (cookie
  entier, sinon morceaux `.0`, `.1`… ; valeur `base64-…` ou JSON brut ; même contrôle que `GoTrueClient._isValidSession`).
  Cookie absent → « aucune session » ; abîmé ou incomplet → « illisible » (le client tranche).
- **`lib/auth/auth-state.ts`** : même contrat que `client.auth.onAuthStateChange`, en deux temps :
  1. tout de suite, d'après le cookie : `SIGNED_IN` puis `INITIAL_SESSION` (ce qu'auth-js annonçait au chargement) si le
     jeton vaut encore plus de 10 s ; `INITIAL_SESSION` sans session sans cookie ; cookie illisible ou jeton presque échu :
     rien, le client est chargé tout de suite et ses événements font foi (comportement d'avant) ;
  2. ensuite, les événements du client lui-même, relayés dans l'ordre. Seul son `INITIAL_SESSION` est rapproché de ce qui
     a été annoncé : autre compte → `SIGNED_IN` ; plus de compte alors qu'un compte était annoncé **et** plus aucun cookie
     → `SIGNED_OUT` (écran « déconnecté » et purges) ; plus de compte avec un cookie encore là (jeton non renouvelable sans
     réseau) → `INITIAL_SESSION` sans session, sans purge, comme avant.
  Client chargé : après l'affichage, au plus tard 90 s avant l'échéance du jeton (marge de renouvellement d'auth-js), au
  retour du réseau ; jamais sans réseau. Visiteur : jamais, sauf si un cookie de session apparaît (connexion dans un
  autre onglet). Tant que le client n'est pas chargé, le relais écoute lui-même le canal d'auth-js entre onglets
  (`BroadcastChannel` nommé comme la clé de stockage) : `SIGNED_OUT` d'un autre onglet est relayé aussitôt.
- **`AuthProvider`** : **même écouteur, mêmes branches, mot pour mot** (les audits `cvf2b-5`, `cvf2b-6`, `cv11b-3`,
  `cv11cb-3`, `cv12b-3` le lisent) ; seule la source change (`authState.onAuthStateChange`). « Se déconnecter » : client
  déjà chargé → `_removeSession` d'auth-js comme avant ; pas encore chargé → cookies effacés tout de suite (filet de
  `dropLocalSession`) et `SIGNED_OUT` annoncé aux autres onglets par le même canal (`announceSignedOut`, même message
  que `GoTrueClient._notifyAllSubscribers`). Rien n'est téléchargé : la déconnexion marche sans réseau. Révocation côté
  serveur (`revokeSoon`) : inchangée.
- **Temps réel** (`hooks/useRealtimeRefresh.ts`, scanner) : client déjà chargé → abonnement tout de suite ; sinon après
  l'affichage. Échec du chargement : état « Hors ligne », nouvel essai au retour du réseau. Le premier affichage ne dépend
  jamais du temps réel (données du serveur ; rechargement à l'abonnement, comme avant).
- **Écrans de connexion** (formulaire, code, mot de passe oublié et réinitialisé, inscription, activation du contrôleur) :
  `await loadBrowserClient()` au geste ; le formulaire de connexion prépare le client une fois affiché (moment libre) ;
  le bouton passe « en cours » dès l'envoi, chargé ou non (inchangé).

### 2.3 Page hors ligne

La page `/billet/hors-ligne` ne demande **aucun** morceau sans réseau : le relais ne charge jamais le client sans réseau
(il attend « online »), et la page elle-même n'a ni `import()` ni temps réel. Il n'y avait donc rien à ajouter au cache du
service worker. Preuve : e2e `terrain.spec.ts` n° 13 (réseau coupé : billet affiché, aucun script en échec pendant 8 s
de chargements différés, `ev-supabase` jamais demandé, puis chargé au retour du réseau).

### 2.4 Gain

Lu sur le run qui l'introduit (856) contre le run de référence (853), même mesure :

| Route | 853 | 856 | Gain |
|---|---:|---:|---:|
| `/` | 215 771 | 156 239 | −59 532 |
| `/events/[id]` | 225 643 | 166 086 | −59 557 |
| `/tickets` | 240 689 | 181 139 | −59 550 |
| `/controller/scanner` | 225 486 | 165 913 | −59 573 |
| `/billet/hors-ligne` | 214 385 | 154 701 | −59 684 |
| `/explore` | 226 398 | 166 844 | −59 554 |

Code commun : 197 894 → 138 210 octets. Les modules de Supabase sont dans trois morceaux chargés plus tard :
`ev-supabase` (le module `client.ts`), `96140` (47 469 octets : `storage-js`, `postgrest-js`, `phoenix`, `realtime-js`…) et
`44530001` (13 948 : `GoTrueClient`).

## 3. Piste 2 — modules en double entre le layout et les pages

**Constat** (relevé du run 853) : 11 à 21 modules par route téléchargés deux fois, dans le morceau du layout (ou un
morceau commun) et dans celui de la page : `Toast` (529 à 779), `useRealtimeRefresh`, `warm-when-idle`, `IconButton`,
`LinkButton`, `IntentLink`, `human-message`, `usePageSettled`, `Logo`, `offline-store` (1 085 sur la page hors ligne), le
cœur de `lucide-react`, `clsx`. Cause : Next construit le layout et chaque page comme des entrées séparées, et webpack ne
met en commun un groupe de modules qu'au-delà de 20 000 octets.

**Cause des +1 047 octets de la fiche apparus au 12d** (runs 825 → 834) : la fiche passe de 17 à 18 fichiers ; le 12d a
créé un morceau partagé `91901.js` (4 648 octets, 8 modules, commun à la fiche et aux écrans des commandes) qui
recopiait `Toast` (779), `IconButton` (288) et `human-message` (170), déjà présents dans le code commun.

**Économie** : groupe `evCommun` de `next.config.mjs`. Tout module de l'application, de `lucide-react` ou de `clsx`
présent dans l'entrée `app/layout` **et** dans une autre entrée va dans `ui-base`, déjà chargé par toutes les pages.
Lecture seule du graphe des morceaux ; React, Next et les morceaux chargés plus tard ne sont pas concernés
(`tests/schema/poids2-doublons.test.ts`). Rien de plus au premier chargement d'aucune route.

**Gain** (run 859 contre 856) : `/` −3 952, fiche −5 400, Mes billets −4 972, scanner −4 493, hors ligne −3 683, Explorer
−3 877 ; de 2 à 4 fichiers de moins par route. Le gain dépasse l'estimation du relevé (1 913 à 3 367) : moins de fichiers,
donc moins d'enveloppes de morceaux et une meilleure compression.

## 4. Pistes non appliquées

- **Cloche des notifications chargée plus tard** (≈ 2 600 octets du code commun : `NotificationBell` 2 440 et
  `lib/notifications`). Elle est rendue pour tout le monde (visiteur : lien vers la connexion) ; la charger plus tard la
  ferait apparaître après le reste de la coquille. Gain faible devant l'objectif déjà dépassé, risque visible : non fait.
- **Menu du compte au premier geste** (≈ 1 100) : il porte « Se déconnecter » ; non touché, comme au premier lot poids.
- **Cible des navigateurs** (`browserslist`) : sans elle, Next vise Chrome 64 et Safari 12 et sert `polyfill-module`
  (≈ 600 octets) ; la relever empêcherait l'application de s'ouvrir sur d'anciens téléphones : décision de produit.
- **Client Supabase réduit** (auth et temps réel seulement, sans `storage-js`, `postgrest-js`, `functions-js`,
  `iceberg-js`) : environ 20 Ko de moins à télécharger après l'affichage, mais il faudrait construire le client à la main
  au lieu de `@supabase/ssr` (cookies de session, renouvellement) : risque sur la session, gain hors budget (le morceau
  n'est plus dans le premier chargement). Non fait.
- **zod, dates** : rien dans le premier chargement des routes budgétées (zod, 26 285 octets, n'est chargé que par les
  formulaires) ; **police** : une seule police locale variable, `display: swap` ; rien à gagner.
- **Décalage de l'accueil** (CLS 0,052 au « chargement réel » de la mesure, sous le seuil de 0,1) : présent à l'identique
  sur `main` (runs 825, 834, 853) ; hors de ce lot, signalé.

## 5. Mes billets

Mesure de départ (run 853) : 91, passages de 88 à 93, TBT 276 à 466 ms. L'affichage principal (LCP) est l'en-tête de
la page, prêt à 0,93 s : c'est le **travail du navigateur** (TBT) qui fait varier la note.

1. **Supabase hors du chargement** (piste 1) : l'initialisation d'auth-js ne se fait plus pendant l'hydratation. Run 856 :
   **94**.
2. **Tâche longue restante** (run 864, rapport Lighthouse) : l'évaluation des modules de Supabase et la création du client
   formaient une tâche de **114 ms** après l'affichage (166 ms sous Next 16), comptée dans le TBT. La création passe au
   tour suivant (`scheduler.yield`, sinon `setTimeout 0`) : **64 ms** au run 867, Mes billets **94** (93 à 96), **95** au
   run complet 870 et **96** au run complet 877 (94 à 98). Sous Next 16 : 88 → **93** (runs 865 → 868).
3. Restent dans le TBT les tâches de l'hydratation elle-même (amorçage de Next, React : 60 à 255 ms, environ 450 ms au
   total) et le calcul du QR (bibliothèque `qrcode.react`, 33 ms, déjà chargée à la demande avec sa place réservée).
   Pistes au § 12 (client réduit, transitions).

## 6. Sécurité : ce qui a été vérifié

Rien n'accorde de droit côté navigateur, avant comme après : le middleware vérifie chaque requête auprès de GoTrue
(`getUser`), les routes vérifient la session (`getServerSessionUser`), profil, rôles et permissions viennent de
`/api/auth/me`, la base applique ses politiques (RLS, temps réel compris). Le changement ne porte que sur le moment où le
navigateur charge la bibliothèque. Point par point :

| Exigence | Ce qui garantit qu'elle tient | Preuve |
|---|---|---|
| Session révoquée refusée (cvf2b 6.5) | inchangé côté serveur : le middleware efface les cookies et pose `ev-session-close` ; au chargement, sans cookie, le relais annonce `INITIAL_SESSION` sans session et `AuthProvider` purge (`sessionEnded()`), sans attendre le client | audit `cvf2b-6-deconnexion` (cas 5) ; `cv11b-3`, `cv11cb-3`, `cv12b-3` (branche INITIAL_SESSION inchangée) |
| Session close dans un autre onglet | client chargé : auth-js (BroadcastChannel) ; pas encore chargé : le relais écoute le même canal ; chargé plus tard sur un cookie effacé : `INITIAL_SESSION` vide relayé en `SIGNED_OUT` | `poids2-supabase` d ; audit `cvf2b-6` cas 1-2 |
| « Se déconnecter » sur cet appareil, avec ou sans réseau | même ordre qu'avant (purges, écran, effacement local, révocation `revokeSoon`) ; sans client chargé : cookies effacés par le filet et `SIGNED_OUT` annoncé aux autres onglets, aucun téléchargement | `securite-deconnexion` (e : ordre, une seule attente), `poids2-supabase` e ; e2e `deconnexion.spec.ts` |
| « Déconnecter tous mes appareils » | inchangé (`/api/auth/sign-out-global` avec les jetons gardés) | `securite-deconnexion` d, audit `cvf2b-6` |
| Double authentification de l'administration | inchangée : `AdminStepUpGate` et les routes du serveur ; aucun fichier touché | e2e connexion des rôles d'administration |
| Droits par rôle | profil et rôles de `/api/auth/me` seulement, comme avant | `droits-boutons-9bis` (run complet) |
| Temps réel réservé aux comptes autorisés | politiques de la base inchangées ; le client garde le jeton de la session (auth-js le passe à realtime-js comme avant) ; abonnements ouverts après l'affichage seulement | `notif-cloche` 6.10, `evenements-en-direct` 9t.8, e2e scanner |
| Jeton échu au chargement | jeton à moins de 10 s de son échéance ou cookie illisible : client chargé tout de suite, ses événements font foi (comportement d'avant) ; sinon client chargé au plus tard 90 s avant l'échéance | `poids2-supabase` b, c |
| Billets hors ligne gardés sans réseau (jeton non renouvelable) | `INITIAL_SESSION` vide avec un cookie encore là : relayé tel quel, aucune purge, comme avant | `relayedEvent` (cas « jeton non renouvelable ») |

Différences de comportement, toutes sans effet sur les droits :
- un onglet de **visiteur** ne charge plus la bibliothèque ; une connexion faite dans un autre onglet y est vue au
  retour sur l'onglet (ou par le canal entre onglets), et non plus immédiatement ;
- l'état « Connexion… » de l'indicateur « En direct » dure jusqu'au chargement du client (après l'affichage) ;
- au chargement, `SIGNED_IN` et `INITIAL_SESSION` arrivent d'après le cookie, avant le client : les purges de la branche
  `SIGNED_IN` (brouillons d'un autre compte) s'appliquent donc **plus tôt** qu'avant.

## 7. Mesure mobile, avant et après

Lighthouse mobile, médiane de 5 passages, seuil 90 ; seuils, calibration et médiane inchangés.

| Run | Contenu | Accueil | Fiche | Mes billets |
|---|---|---|---|---|
| 853 | référence (code de `main`) | 95 | 93 | 91 |
| 856 | Supabase après l'affichage | 96 | 94 | 94 |
| 859 | + doublons | faussée (machine trop rapide, 3 tentatives) | — | — |
| 864 | remesure | 93 | 93 | 93 |
| 867 | + création au tour suivant | 96 | 96 | 94 |
| 870 | run complet (rouge ailleurs, § 10) | 97 | 95 | 95 |
| **877** | **run complet final** | **97** | **94** | **96** |

## 8. Preuve pour Next 16

Branche **jetable** `deps/next16-poids2` = `deps/next16` (`7984e4dc6`) + `poids/lot2` ; rien fusionné dans
`deps/next16`. Conflits : `verify.yml` (branches `deps/**` et `poids/**`, les deux gardées), `next.config.mjs` (fonctions
des deux lots, gardées). Construction webpack, mesure `scripts/js-budget.mjs` inchangée. Run 868 (tête de ce lot,
`b858cd78a`) :

| Route | Budget | Next 16 avant ce lot (run 845) | Next 16 + ce lot (run 868) | Marge | Next 15, même code (run 867) | Écart Next 16 |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 226 342 | 244 169 | **182 003** | **44 339** | 152 362 | +29 641 |
| `/events/[id]` | 233 316 | 254 510 | **190 403** | **42 913** | 160 761 | +29 642 |
| `/tickets` | 250 417 | 269 100 | **205 597** | **44 820** | 176 242 | +29 355 |
| `/controller/scanner` | 234 911 | 253 212 | **190 115** | **44 796** | 161 495 | +28 620 |
| `/billet/hors-ligne` | 224 268 | 242 832 | **180 384** | **43 884** | 151 093 | +29 291 |
| `/explore` | 235 712 | 254 429 | **192 412** | **43 300** | 163 042 | +29 370 |

Les six routes tiennent leur budget avec au moins 42 913 octets de marge (exigé : 5 000).

Pour le lot Next 16 (information, hors critère de cette preuve) : mesure mobile sous Next 16, runs 865 puis 868 :
accueil 93 / 92, fiche **90 / 89**, Mes billets **88 / 93**. Le TBT reste plus élevé qu'en Next 15 (routeur et react-dom
plus lourds) ; la fiche est au seuil, à surveiller à la reprise.

## 9. Captures comparées

Six pages budgétées : accueil, fiche en cours, Mes billets, Explorer (concerts), scanner (accueil du contrôle, sombre
seulement), billet hors ligne (QR) ; mobile et ordinateur, clair et sombre : 22 captures. Avant : run complet de `main`
852 (`e916d008c`, point de départ du lot) ; après : runs complets 870 et 877 (mêmes résultats ; chiffres du 877). Comparaison pixel à pixel (écart par canal > 16),
puis à l'œil des zones différentes.

| Capture | Pixels différents | Ce qui diffère |
|---|---:|---|
| accueil (×4) | 0,10 à 0,15 % | dates des événements de démonstration (« jeudi 10 » → « vendredi 11 décembre ») |
| Explorer (×4) | 0 à 0,14 % | heures et dates de démonstration |
| fiche en cours (×4) | 0,03 à 0,05 % | heure et compte à rebours |
| Mes billets (×4) | 0,002 à 0,02 % | compte à rebours |
| scanner (×2) | 0,13 à 0,23 % | date du contrôle |
| billet hors ligne (×4) | 0,13 à 0,24 % | QR (codes de l'heure) |

**Aucune différence de mise en page, de couleur ni d'élément.** Les écarts sont des données qui changent d'un run à
l'autre ; témoin : deux runs de `main` sans changement de ces pages (834 et 852) diffèrent de 0 à 0,76 %, aux mêmes
endroits. Les 24 captures de référence du run 834 restent dans
`C:\Users\DELL\Documents\sauvegarde-event-village\next16-captures-reference-run834\`.

## 10. Runs

| Run | Commit | Contenu | Résultat |
|---|---|---|---|
| 853 | `4fe1f29e9` | référence (code de `main`, `poids/**` dans `verify.yml`) | vert ; relevé des modules |
| 856 | `2807ecbba` | Supabase après l'affichage | 25/25 suites ; lint rouge (anciens noms de couleur, 4 écrans touchés) ; responsive : 1 × n° 418 connue (fiche, minuit, signature `$RV` du rapport stabilité) ; budgets −59 532 à −59 684 ; mesure 96 / 94 / 94 |
| 859 | `48ee1f45e` | + doublons, + couleurs | suites, lint, responsive (0 défaut, 0 erreur d'hydratation) verts ; mesure faussée (machine trop rapide) |
| 864 | `1cabce433` | remesure | vert : 93 / 93 / 93 |
| 865 | `3e4eb0540` (jetable) | preuve Next 16 | budgets tenus (marges 42 960 à 44 867) ; mesure 93 / 90 / 88 |
| 867 | `b858cd78a` | + création au tour suivant | vert : 96 / 96 / 94 |
| 868 | `d4f3c71f5` (jetable) | preuve Next 16, tête du lot | budgets tenus (marges 42 913 à 44 820) ; mesure 92 / 89 / 93 |
| 870 | `9aa2e1bfb` | **run complet** | tout vert sauf 1 capture sur 783 (`pilotage-apercu`, `document-title`, intermittente connue, hors lot) |
| 874 | `d65a37c86` | run complet (relance) | rouge : 3 échecs e2e. (1) même capture intermittente du pilotage (mobile sombre) ; (2) recette, acte 4 : deux champs « Rechercher un événement » sur Explorer, signature du n° 418 décrite au rapport stabilité (run 775 : React refait la page, l'ancien champ du serveur reste) ; (3) **mon** test terrain n° 13 : l'aide commune `openTicketThumb` fait défiler la vignette pendant le clic, le carrousel déplie alors le billet devenu courant et la vignette disparaît (« détachée ») — corrigé dans le seul test n° 13 (`a4c1e64a2`), aide commune inchangée. Suites, responsive, budgets, mesure (97 / 95 / 96) verts |
| **877** | `a813aaea3` | **run complet final** (+ test n° 13, + `main` 28e428dab : lot 13-0) | **entièrement vert** : 669/669, e2e 783 captures, terrain 14/14, responsive 198 / 0, budgets, mesure 97 / 94 / 96 |

## 11. Tests ajoutés ou modifiés

**Ajoutés**
- `tests/schema/poids2-supabase.test.ts` : graphe statique du navigateur (aucun chemin vers `lib/supabase/client.ts`,
  aucune valeur de `@supabase/*`, un seul `import()`), cookie écrit par la **vraie** `@supabase/ssr` relu à l'identique
  (ordinaire, découpé en morceaux, accents, JSON brut), cookies abîmés, règle de relais, relais dans un faux navigateur,
  canal entre onglets, `AuthProvider`. Le test sait échouer (mutation : import statique ajouté → rouge).
- `tests/schema/poids2-doublons.test.ts` : règle `sharedWithLayout` sur un faux graphe des morceaux.
- e2e `terrain.spec.ts` n° 13 : réseau coupé sur la page hors ligne (13 scripts demandés sans réseau, 0 en échec,
  `ev-supabase` jamais demandé, puis chargé au retour du réseau). Il ouvre le billet par sa propre fonction
  (`openWalletTicketOffline`, run 874), l'aide commune `openTicketThumb` restant inchangée.

**Modifiés** : aucun test existant (assertions comprises). Aucune suite de `tests/audit/` ni de `tests/audit-auth/`
touchée.

**Autres fichiers à signaler**
- `.github/workflows/verify.yml` : `'poids/**'` ajouté aux branches (sans quoi la branche imposée n'avait aucun run).
- `app/controller/setup`, `app/forgot-password`, `app/register`, `app/reset-password` : anciens noms de couleur remplacés
  par la table d'alias de `tailwind.config.ts` (même variable CSS, rendu identique), car `scripts/design-anciens-noms.mjs`
  les interdit dans tout fichier modifié (run 856).

## 12. Autres idées de fluidité (non faites), classées par valeur

1. **Client Supabase réduit au strict nécessaire** (auth + temps réel) : ≈ 20 Ko et une tâche plus courte après
   l'affichage, sur toutes les pages qui suivent le temps réel. À faire avec une contre-vérification de la session.
2. **Next 16 : transitions de vue** (`<ViewTransition>`) entre la liste et la fiche, et **`<Activity>`** pour garder l'état
   des onglets de Mes billets : navigation sans écran blanc ni rechargement de la liste.
3. **Temps réel mutualisé** : un seul canal par page (aujourd'hui un par composant abonné), moins de connexions et de
   rechargements groupés.
4. **Préchargement de la fiche au survol ou à l'apparition d'une carte** (données et morceau), déjà en place pour
   certains liens : l'étendre aux cartes d'Explorer.
5. **Cloche des notifications et menu du compte au premier geste**, avec place réservée et fondu : ≈ 3,7 Ko de moins
   sur toutes les pages (§ 4).
6. **Décalage de l'accueil** (CLS 0,052) : trouver l'élément qui bouge au « chargement réel » et lui réserver sa place.

## 13. Rangement

- Branche jetable `deps/next16-poids2` (preuve, § 8) : supprimée sur GitHub et en local, avec son worktree ;
  `deps/next16` n'a reçu aucun commit.
- Jonction `node_modules` du worktree retirée (`cmd /c rmdir`), `.env.test` local (copie de `.env.test.example`) retiré.
- Mémoire de la mesure : la consigne habituelle s'applique ; une mesure « faussée » (machine trop rapide) se refait sans
  toucher au code (run 859 → 864).

## 14. Correctifs après contre-vérification

Contre-vérification : `docs/audit-poids2.md` (branche `poids/cv-rouges`, `6b2f155ca`) — aucun trou critique ni élevé ;
T4 moyen, T1 et T2 faibles, T3 moyen préexistant, remarque N1. Décisions de Fallou du 29/11 appliquées telles quelles.
Tests de l'audit repris dans cette branche **sans changement** (`380601dd6`). **L'écouteur d'AuthProvider n'est pas
touché** : les cinq audits qui le lisent mot pour mot restent verts.

| Trou | Correctif | Commit | Preuve |
|---|---|---|---|
| **T4** (moyen) — morceau du client en échec : bascule de compte faite dans un autre onglet non vue | Le canal entre onglets relaie **chaque** annonce telle quelle (`deliver(event, session)`, forme vérifiée par `channelMessage`), comme `GoTrueClient._notifyAllSubscribers(…, false)`, puis charge le client. Chargement en échec : nouvel essai après une attente qui double (1 s → 30 s), au retour du réseau et **au retour sur l'onglet** (`focus`, `visibilitychange`) | `2cfc7df66` | e2e de l'audit n° 5 en **vrai navigateur à deux onglets**, morceau refusé : « onglet 1 affiche A : false, B : true » (run 904, rouge au run 899) ; témoin vert |
| **T1** (faible) — sans réseau, jeton échu ou cookie illisible : aucun événement, chargement sans fin | Tant que rien n'est annoncé, « aucune session » (`INITIAL_SESSION` sans session) est annoncé quand le client ne peut pas être chargé (sans réseau) ou que son chargement échoue, comme auth-js après ses essais. Le cookie est là : `sessionEnded()` faux, **aucune purge**. Au retour du réseau, le client relu passe en `SIGNED_IN` | `2cfc7df66` | banc `cvpoids2-trous` T1 ×3 verts ; e2e terrain n° 14 (étape 1 : jeton échu, réseau coupé, billet gardé) |
| **T2** (faible) — cookie entre guillemets lu, alors que @supabase/ssr ne le lit pas | Ligne `cookie-session.ts:48` retirée : même lecture que la bibliothèque (« illisible », le client tranche) | `245ff87aa` | banc T2 vert (`"lot":"unreadable","ssr":"∅"`) |
| **T3** (moyen, préexistant) — billets hors ligne effacés quand la page s'ouvre sans cookie | **Décision** : jamais sur la seule absence de cookie ou de session. `clearOfflineStore(true)` (seul appel : chemin « page chargée sans session » d'AuthProvider) garde les billets sauf si `sessionEnded()` vient de lire le **signal du serveur** (`sessionClosedBySignal()`). Les autres purges de ce chemin (mémoire du contrôle, brouillons, paiement, notifications) restent. Le rapprochement « plus de cookie → `SIGNED_OUT` » du relais exige aussi ce signal. Cas (c) : `clearOfflineStoreOfOtherAccount`, appelé par un effet d'AuthProvider sur le compte connecté (**hors de l'écouteur**), efface les billets d'un autre compte même après un rechargement et quel que soit le rôle | `9a4773e7d` (+ `2cfc7df66` pour le relais) | banc T3 vert (« billets du téléphone : 1 → 1 ») ; `poids2-billets` (vrai stockage) ; e2e terrain n° 14 |
| **N1** (remarque) — commentaire faux sur le service worker | Corrigé (`lib/supabase/browser.ts`) | `245ff87aa` | lecture |

**(a), (b), (c) purgent toujours** (`tests/schema/poids2-billets.test.ts`, vrai `offline-store` sur faux IndexedDB, vrai
`session-signal` sur faux `document.cookie` ; le test sait échouer : sans la garde T3, 2 rouges) :
- (a) « Se déconnecter » et « Déconnecter tous mes appareils » sur cet appareil : `signOut` appelle `clearOfflineStore()`
  (sans argument : effacement entier) ; `SIGNED_OUT` vu d'un autre onglet aussi. Billets : 1 → 0.
- (b) session close par le serveur (révocation, « Déconnecter tous mes appareils » depuis un autre appareil) : le
  middleware pose `ev-session-close=1` ; `sessionEnded()` le consomme, `clearOfflineStore(true)` efface. Billets : 1 → 0 ;
  e2e terrain n° 14 étape 3 (réseau coupé, signal posé : « billet n'est pas enregistré sur ce téléphone »).
- (c) un autre compte : 1 → 0 ; le même compte : gardés.
- Gardés : cookie supprimé sans signal (1 → 1, e2e n° 14 étape 2) ; jeton échu (`sessionEnded()` faux, e2e n° 14 étape 1).

**Assertion de l'audit et décision T3** : aucune assertion de l'audit n'a eu à changer. Le garde-fou « visiteur »
(`cvpoids2-trous.test.ts`, G, « purges faites avant le lot et plus après ») compare les **noms** des purges notées par le
banc : `clearOfflineStore(true)` est toujours appelé sur ce chemin, seul son effet sur les billets change ; le test T3,
lui, exécute le vrai `clearOfflineStore(true)` et constate que le billet reste. Les deux sont verts.

**Test du lot modifié (signalé)** : `tests/schema/poids2-supabase.test.ts`, case c : le cas « cookie effacé → `SIGNED_OUT` »
devient deux cas (avec le signal du serveur → `SIGNED_OUT` ; sans → `INITIAL_SESSION`), conformément à la décision T3 ;
ajout des contrôles `channelMessage` et `retryDelayMs`. **Ajoutés** : `tests/schema/poids2-billets.test.ts`, e2e
`terrain.spec.ts` n° 14.

**Poids** (run 904, même mesure) : +467 octets sur chaque route pour les correctifs ; marges toujours ≥ 72 000.

| Route | Run 877 | Run 904 | Écart | Marge |
|---|---:|---:|---:|---:|
| `/` | 152 362 | 152 829 | +467 | 73 513 |
| `/events/[id]` | 160 761 | 161 227 | +466 | 72 089 |
| `/tickets` | 176 242 | 176 708 | +466 | 73 709 |
| `/controller/scanner` | 161 495 | 161 960 | +465 | 72 951 |
| `/billet/hors-ligne` | 151 093 | 151 559 | +466 | 72 709 |
| `/explore` | 163 042 | 163 507 | +465 | 72 205 |

**Runs** : 904 (`2cfc7df66`, rapide) : 15/15 suites (banc de l'audit, 5 audits, suites de la session et du hors-ligne),
typecheck, lint, e2e de l'audit 6/6 (T4 vert), morceaux « aucune fuite » ; mesure mobile **faussée** (machine trop rapide,
indice ≈ 3 050, trois tentatives : sans rapport avec le code). Run complet final : **911** (`50de92fee`, `main` 19cff4991 fusionné) — rouge **seulement** sur l'erreur React n° 418 connue ; arrêté sans
relance, comme le demande la consigne :
- 671/671 suites (4 lots), typecheck, lint, contrôle responsive 198 / 0 défaut, budgets (/ 152 829, fiche 161 227,
  Mes billets 176 708, scanner 161 960, hors ligne 151 559, Explorer 163 507), mesure mobile **96 / 97 / 98**
  dès la tentative 1 ;
- e2e : connexion des 11 rôles, captures **783/783**, emails, dev-page, fumée, **terrain 15/15** (n° 13, et n° 14 :
  « 14.1 jeton échu … billet gardé », « 14.2 cookie de session supprimé … billet gardé », « 14.3 signal du serveur : billet
  effacé ; signal consommé : true »), PWA, déconnexion, connexion-course, fake-prod, perf ;
- seul rouge : recette, acte 4 (« visiteur : recherche… ») — `getByLabel(/^rechercher un événement/i) resolved to 2
  elements` sur Explorer, l'ancien champ du serveur et le nouveau : signature du n° 418 décrite au rapport stabilité
  (run 775, avant ce lot). Les actes suivants sont sautés (même projet).

Run complet précédent **906** (`19ff10fc8`) : 670/671 — `design1c-responsive` rouge, causé par la reprise de
`scripts/e2e/run-e2e.mjs` de la contre-vérification (ligne `PAR_DEFAUT` réécrite, lue mot pour mot par ce test), corrigé
en `50de92fee` sans changer d'assertion ; e2e rouge seulement sur la capture intermittente `pilotage-apercu`
(`document-title`, ×3) ; mesure 94 / 95 / 97.

**Point d'attention (à trancher, rien n'a été relancé ni changé pour lui).** Les deux constats « connus » sortent plus
souvent sur cette branche que sur les autres, relevé des e2e de ci-results (runs 852 à 911) :

| Constat | `poids/lot2` (runs complets 870, 874, 877, 906, 911) | autres branches (12 runs complets) |
|---|---|---|
| n° 418 sur Explorer (deux champs de recherche, recette acte 4) | 2 (874, 911) | 0 |
| capture `pilotage-apercu` sans `<title>` | 3 (870, 874, 906) | 2 (`lot12e/statistiques` 872, 883) |

Hypothèse (non prouvée) : le défaut de React se déclenche quand une limite `Suspense` reçoit une mise à jour avant la
fin de son hydratation. Avant ce lot, la première annonce de session arrivait après l'initialisation d'auth-js ; elle
arrive désormais, d'après le cookie, dès l'effet d'AuthProvider, pendant l'hydratation des parties encore en flux, ce
qui la rapproche de la fenêtre du défaut. Piste proposée, non faite : annoncer la session du cookie après la fin de
l'hydratation (tâche suivante ou moment libre), sans rien changer d'autre ; ou attendre le lot Next 16, qui corrige le
défaut (0 erreur sur 576 chargements de stress)..

### 14.1 Annonce de la session après l'hydratation (décision du 29/11, option 1) — ARRÊT avant la fusion

**Changement** (`lib/auth/auth-state.ts`, `lib/auth/session-signal.ts`) : les annonces faites d'après le cookie
(`SIGNED_IN` puis `INITIAL_SESSION`, ou `INITIAL_SESSION` sans session) partent après le chargement complet de la page
(événement `load` : document lu et tous ses scripts exécutés, morceaux de la page compris), puis au premier moment libre
(`requestIdleCallback`, 2 s au plus ; sans lui : 50 ms) — `afterHydration`. Même contrat, mêmes événements, même ordre :
si un autre événement arrive avant (autre onglet, client chargé), l'annonce en attente part juste avant lui. Sans
cookie, l'état de la session est relevé au chargement (`snapshotSessionEnd`) et rendu par le `sessionEnded()` de
l'annonce : mêmes purges qu'auth-js annonçant au chargement. Écouteur d'AuthProvider intact. Premier rendu : AuthProvider
part en visiteur « en chargement », comme le serveur ; aucun composant ne lit la session ni le cookie de session pendant
le rendu (seul `ThemeProvider` lit un cookie, le thème, dans un effet, inchangé).

Commits : `0f2429dc9` (annonce après l’hydratation), `9d06d95c8` (stress élargi), `865a46771` (attente de `load` au lieu de `DOMContentLoaded`, après le
run 916). Tests du lot modifiés (signalés) : `tests/schema/poids2-supabase.test.ts` (attente 50 → 300 ms, test
d'`afterHydration`) ; `e2e/hydratation.responsive.spec.ts` (compteur des morceaux retardés repris de `deps/next16` ;
accueil, Explorer et fiche en client connecté dans « page tardive » et « flux retardé » ; assertions ajoutées, aucune
retirée). Local : banc de l'audit 24/24, cinq audits verts, `poids2-supabase` 13/13, `poids2-billets` 6/6.

**Preuve par le stress** (runs rapides, `ci-hydratation: stress`, visiteur et connecté ; ≈ 1 024 chargements par run :
flux retardé 216, rechargements répétés 288, page tardive 216, groupes ordinaires 304) :

| Run | Tête | Erreurs d'hydratation | Détail |
|---|---|---|---|
| 915 | `9d06d95c8` (annonce après `DOMContentLoaded`) | **0** | tous groupes verts |
| 916 | `9d06d95c8` (jumeau) | **1** | Explorer, visiteur, flux retardé (fin du document +600 ms, morceaux de page +2 000 ms), sombre, 390 px : n° 418 « HTML » à 2 057 ms, rejeu `$RV`, dernier nœud rattaché dans l'en-tête (menu du compte), `<main>` non rattaché |
| 917 | `865a46771` (annonce après `load`) | **0** | tous groupes verts |
| 918 | `865a46771` (jumeau) | **1** | accueil, visiteur, flux retardé, sombre, 1 440 px : n° 418 « HTML » à 2 087 ms, même signature ; aucune écriture dans le document avant l'écart |

**Critère non tenu** (0 erreur sur 2 runs) : je me suis arrêté avant la fusion de `main` (13c-1), le run complet et la
fusion dans `main`. Les deux n° 418 tombent **à l'arrivée du morceau de page retardé** (2 057 et 2 087 ms, pour un retard
de 2 000 ms), pendant le rejeu de React ; avec l'attente de `load`, l'annonce de la session ne peut partir qu'après ce
morceau, et le relevé ne montre aucune écriture dans le document avant l'écart. Ce sont donc, selon toute
vraisemblance, le défaut de React de Next 15.5 provoqué par le stress lui-même (le lot stabilité l'avait reproduit sur
`main`, run 809, avec ces mêmes groupes), et non un écart causé par l'annonce de la session. Taux observé : 2 sur ≈ 4 100
chargements de stress (runs 915-918). Run 918 : aussi un échec de la carte B (« prix retiré de l'Explorer : toujours faux
après 65 000 ms », invalidation du catalogue), vert aux runs 856 à 917 de la branche ; non analysé plus avant.

**Décision de Fallou (29/11)** : les deux erreurs des runs 916 et 918 sont acceptées comme le défaut connu de React de
Next 15.5 déclenché par le stress : l'annonce de la session est impossible à ce moment-là (elle attend `load`, donc le
morceau retardé), et la signature est celle du rapport stabilité. Le changement « annonce après `load` » est gardé. La
branche jumelle `poids/lot2-stress-b` est supprimée (locale et distante). Suite : fusion de `main` (13c-1), un run
complet, puis la fusion dans `main` s'il est entièrement vert.

### 14.2 Run complet 923 — ARRÊT, pas de fusion

Run complet **923** (`f817227c1`, `main` 7da90e3b3 fusionné : lots 13c-1 et 12e-1) : 688/688 suites, typecheck, lint,
contrôle responsive 200 / 0 défaut, budgets, mesure mobile **95 / 95 / 96** (tentative 1), e2e vert pour connexion,
emails, dev-page, terrain, PWA, déconnexion, connexion-course, fake-prod, perf, recette. Deux rouges :

1. capture `pilotage-apercu` ordinateur sombre (`document-title`) : intermittente connue, permise par la consigne ;
2. **fumée, étape 8** (« rappels J-1 puis H-3 … cloche ») : `getByRole('dialog', { name: /^notifications$/i })` jamais
   visible (15 s) après le toucher de la cloche (`e2e/support/parcours.ts:227`, appelé par `e2e/fumee.spec.ts:397`).
   **Hors de la liste permise : arrêt, aucune relance.**

Cause (lecture du code, non contredite par le journal) : la cloche décide au toucher (`components/notifications/
NotificationBell.tsx:268-271`) : sans compte connecté, elle mène à `/login` au lieu d'ouvrir le panneau. Depuis
`865a46771`, la session lue dans le cookie n'est annoncée qu'après le chargement complet de la page (`load`) puis le
premier moment libre ; pendant cette fenêtre, AuthProvider est « en chargement », sans compte, et un toucher de la
cloche part vers `/login`. La fumée touche la cloche juste après l'arrivée sur la page : elle tombe dans la fenêtre. C'est
un défaut réel causé par l'annonce retardée (aux runs 870 à 911, annonce dès l'effet, la même étape était verte), pas un
intermittent.

Pistes, à décider (rien n'est fait) :
- garder l'annonce après l'hydratation, mais la rapprocher (fin de la lecture du document au lieu de `load`, comme au
  run 915) **et** faire attendre les gestes qui dépendent du compte (cloche, menu du compte, achat) tant que la session est
  « en chargement » (état « en cours » au toucher, puis action) au lieu de les traiter en visiteur ;
- ou revenir à l'annonce dès l'effet (runs 870-911) et accepter le n° 418 jusqu'au lot Next 16.

### 14.3 Option A : trois états de la session, gestes qui attendent la réponse

**Décision de Fallou (29/11, après le run 923)** : annonce de la session juste après l'hydratation, dès la lecture
complète du document (comme au run 915), plus après `load` ; trois états distincts partout ; les gestes qui dépendent du
compte attendent la réponse.

**Changements** (commits `930918397`, code ; `0692639a4`, tests) :
- `lib/auth/auth-state.ts` : `afterHydration` attend de nouveau `DOMContentLoaded`, puis le premier moment libre (2 s au
  plus) ; jamais pendant le premier rendu. Même contrat, mêmes événements, même ordre (annonce en attente envoyée juste
  avant tout autre événement ; état « sans cookie » relevé au chargement).
- `components/providers/AuthProvider.tsx` (hors de l'écouteur, intact) : `sessionState` (« unknown » : session pas encore
  connue — premier rendu, identique au serveur, puis jusqu'à l'annonce ; « connected » ; « visitor »), `waitForSession`,
  repère `html[data-ev-session]` posé après le montage (pour les tests).
- **Une seule aide commune**, `hooks/useSessionGate.ts` : session connue → le geste agit tout de suite ; pas encore
  connue → « en cours » sur le bouton (`aria-busy`, `data-ev-session-wait` : opacité en 150 ms, aucune taille ni place
  changée, coupé si « réduire les animations »), attente de la réponse, puis le geste avec l'état du rendu qui suit ; pas
  de réponse en 3 s → comme avant.
- **Gestes branchés** (trouvés en cherchant les décisions prises au toucher sur la session : renvois vers la connexion,
  tests de `isAuthenticated`, `user`, `isUserLoggedIn` dans un gestionnaire) : cloche, menu du compte, favoris (cœurs des
  cartes, délégation), acheter des billets (trois boutons de la fiche), réserver une table depuis la fiche, réserver une
  table au restaurant, réserver une salle, commander à la carte, choisir sa ville sur l'accueil. Les autres décisions
  attendaient déjà la session (pages du profil, de l'espace partenaire, des commandes, des livreurs, rejeu d'un cœur
  touché avant le chargement) ou se fondent sur la réponse du serveur (paiement : 401 → reconnexion).
- **Écrans** : la coquille n'affiche ni le compte ni « Se connecter » tant que la session n'est pas connue (en-tête du
  téléphone, pied du menu, pied de la barre latérale : place réservée neutre de même taille ; état connu en fondu de
  180 ms) ; le menu du compte de l'ordinateur garde son bouton neutre « Mon compte » et n'ouvre son contenu qu'après la
  réponse ; l'inscription partenaire ne montre ni le formulaire du visiteur ni l'encart « déjà connecté » avant la réponse.
  Le panier de la commande restait déjà « inactif » sans invite de connexion pendant le chargement.

**Tests** : `tests/schema/poids2-gestes.test.ts` (nouveau : trois états, aide unique, chaque geste branché, coquille,
annonce après `DOMContentLoaded`) ; e2e `terrain.spec.ts` n° 15 (cloche) et 16 (favori), connecté et visiteur : moment
libre retardé de 1,5 s, toucher pendant `html[data-ev-session="unknown"]`, bouton « en cours », puis panneau ouvert ou
favori enregistré (connecté), connexion (visiteur). Test du lot modifié (signalé) : `poids2-supabase` (attente de
`DOMContentLoaded`). Écouteur d'AuthProvider intact ; cinq audits, banc de la contre-vérification (T1 à T3) et e2e T4
verts.

**Stress d'hydratation** (connecté et visiteur, ≈ 1 024 chargements par run) : runs rapides **926** (`0692639a4`) et **929** (`d6de39179`) : **0 erreur d'hydratation sur chacun** (flux retardé
4 × 54, rechargements répétés 4 × 72, page tardive 4 × 54, groupes ordinaires 16 × 19 chargements, tous à 0 en échec ;
141, 408 et 282 morceaux de page retardés par groupe) ; suites 21/21 puis 2/2 ; contrôle responsive 287/287.

**Run complet** : **930** (`0f06a0e47`, `main` 656d5e33c fusionné) — **ROUGE, arrêt sans fusion** (rouges hors de la liste permise).
Vert : 689/689 suites, typecheck, lint, responsive 200 / 0 défaut, budgets (/ 153 839, fiche 162 269, Mes billets
177 718, scanner 162 970, hors ligne 152 569, Explorer 164 517 : +1 010 octets par route pour l'option A), mesure mobile
**93 / 94 / 97** (tentative 1), e2e : connexion, emails, dev-page, PWA, déconnexion, connexion-course, fake-prod, perf ;
terrain n° 15 et 16 (cloche, favori, connecté et visiteur) **verts** : au toucher, session « unknown », bouton
`aria-busy=true`, puis panneau, favori enregistré ou connexion. Rouges :

| Phase | Test | Erreur | Statut |
|---|---|---|---|
| captures | `pilotage-apercu` mobile sombre | axe `document-title` | intermittent connu (permis) |
| recette | acte 4, « visiteur : recherche… » | `getByLabel(/^rechercher un événement/i) resolved to 2 elements` sur Explorer | signature du n° 418 connue (permise) — de nouveau avec l'annonce après `DOMContentLoaded` (déjà aux runs 874 et 911) |
| captures | `billet-vignette-hors-ligne` mobile clair (client, service worker autorisé) | lot hors ligne du billet en vignette jamais enregistré en 60 s (`captures.spec.ts:302`) | **nouveau, hors liste** |
| terrain | n° 1, téléphone en avance puis en retard de 5 min | `locator.click` de la vignette du billet : 15 s à « attendre visible, actif et stable » (`terrain.spec.ts:104` via `openTicketThumb`) | **nouveau, hors liste** |
| fumée | étape 5, « le partenaire propriétaire scanne le billet (caméra simulée) » | test arrêté au bout de 20 min, `browserContext.close` en erreur | **nouveau, hors liste** |

Les trois nouveaux rouges touchent Mes billets et le billet hors ligne (téléchargement du lot, vignette du carrousel,
scan du billet). Aucune erreur de page ni exception n'est relevée dans le journal. Ils étaient verts aux runs 877, 911 et
923 ; ils apparaissent avec l'option A (`930918397`). Cause non établie : rien n'est relancé ni corrigé, conformément à
la consigne (« pour tout autre rouge : arrête-toi »). Pistes à examiner en premier : l'effet de garde des billets d'un
autre compte (`clearOfflineStoreOfOtherAccount`, appelé à chaque changement du compte connecté) face à la
synchronisation des billets hors ligne, et le nouvel état « session pas encore connue » vu par Mes billets.

### 14.4 Recherche de la cause des rouges du run 930 (deux tentatives), puis repli sur l'option B

**Décision de Fallou (30/11)** : reproduire les trois rouges nouveaux du run 930, en runs rapides limités à ces tests,
avec traces et journal ; comparer `f817227c1` (run 923, verts) et l'option A (`930918397`, `0692639a4`) ; deux
tentatives au plus, puis repli sur l'option B si la cause n'est pas trouvée.

**Banc** (branches jetables `poids/repro-a` = option A, `poids/repro-b` = `f817227c1`, supprimées depuis, avec leur
worktree) : job « perf » remplacé par une seule étape qui lance le terrain n° 1, la capture `billet-vignette-hors-ligne`
et la fumée, avec le journal du navigateur ; à la tentative 2, journal réseau du client (code dynamique, codes hors
ligne, `/api/tickets`, `/api/auth/me`, jeton présent ou non), attente du code dynamique bornée à 90 s avec relevé de Mes
billets, fumée répétée trois fois.

| Run | Branche | Terrain n° 1 | Capture (clair et sombre) | Fumée |
|---|---|---|---|---|
| 939 | option A | vert | non lancée (filtre coupé par npm) | verte |
| 940 | `f817227c1` | vert | non lancée | **rouge, étape 5, 20 min** |
| 946 | `f817227c1` | vert | **verte** (2/2) | **rouge, étape 5, 20 min** (répétition 3 ; les répétitions 1 et 2 tombent à l'étape 1 sur un titre en double, sans rapport) |
| 947 | option A | vert | **verte** (2/2) | **rouge, étape 5, 20 min** (idem) |

(941 et 942 : lancés par erreur en runs complets — lignes du mode rapide oubliées dans le message —, annulés par la
poussée suivante.)

**Fumée, étape 5 : cause trouvée.** Journal réseau du run 947 : le test attend la réponse réussie du code dynamique du
billet acheté (`waitForResponse`, sans limite) puis lit son corps. La liste de Mes billets arrive avec la page, avant
l'annonce de la session (faite après l'affichage, à `load` au 923 comme à `DOMContentLoaded` dans l'option A) : la
première carte demande son code tout de suite, sans jeton (`t=8680`). La session arrive 130 ms plus tard ; le cycle du
code dynamique de la carte dépendait du jeton et du compte (`[id, showCode, isTransferLocked, accessToken, userId,
started]`) : il est relancé, une seconde demande part avec le jeton (`t=8809`), la première est abandonnée — sa réponse
arrive la première (`t=8813`, 200) mais la page ne lit jamais son corps. Playwright attend ce corps sans fin : 20 min,
puis `browserContext.close` en erreur. Ce n'est donc pas l'option A : c'est l'annonce faite après l'affichage, présente
dans les deux versions (même rouge sur `f817227c1` aux runs 940 et 946). Les trois pistes de la consigne ont été
écartées : l'effacement des billets d'un autre compte ne s'applique pas (même compte), la synchronisation des billets
hors ligne n'attend pas une session déjà connue, aucun bouton de Mes billets n'est resté « en cours » ou désactivé
(relevés : `busy 0`, `wait 0`).

**Correction à la racine** (`c9219dd4c`, `components/tickets/TicketCard.tsx`) : le jeton et le compte sont lus au moment
de chaque demande (références) ; le cycle du code dynamique ne dépend plus de la session (`[id, showCode,
isTransferLocked, started]`). L'arrivée ou le renouvellement de la session ne relance plus le cycle et n'abandonne plus de
demande : la suivante part avec le jeton courant (le cookie de session suffit à la première). Une demande en moins à
chaque ouverture de Mes billets (quota du code dynamique : 60 par minute et par compte). Écouteur d'AuthProvider intact.

**Preuve** :
- `tests/schema/poids2-code-vivant.test.ts` (nouveau) : dépendances du cycle sans jeton ni compte, lecture par
  références ; 2/2 sur la correction, 0/2 sur l'ancien code (vérifié localement).
- e2e `terrain.spec.ts` n° 17 (nouveau) : première réponse du code dynamique retenue 3,5 s pour que la session arrive à
  coup sûr pendant la demande ; une seule demande pour ce billet pendant la première, chaque réponse lue jusqu'au bout.
  **Sans la correction** (run 952, option A) : **deux demandes** pour le même billet pendant la demande retenue (sans
  jeton, puis avec jeton) — le défaut. Le test y tombait sur une assertion d'ordre mal écrite (il comparait l'arrivée
  de la session à la réponse de la seconde demande, arrivée avant celle de la demande retenue) : corrigée depuis (la
  réponse prise est celle de la demande retenue). **Avec la correction** (run 953) : une demande, sans jeton ; session
  connue 1 859 ms après, réponse 3 524 ms après ; vert.

**Run complet de l'option A corrigée : 953** (`7afd35e43`, `main` aa1742cf3 fusionné) — fumée **verte**, terrain n° 1
**vert**, n° 17 vert, suites 4 lots vertes, responsive vert, mesure mobile valide dès la tentative 1. **Un seul rouge,
hors de la liste permise** : capture `billet-vignette-hors-ligne` mobile **clair** — de nouveau « lot hors ligne du
billet en vignette jamais enregistré en 60 s » (comme au 930) ; la même capture en **sombre**, plus tard dans le même
run, est verte, et elle est verte seule (946, 947). Au moment de l'échec, même le premier billet du carrousel affiche
« Ouvrez ce billet avec du réseau avant d'arriver » (lot absent, téléchargement terminé sans succès) ; aucun avertissement
`[hors-ligne]` n'est publié pour cette capture, et la route des codes hors ligne ne journalise pas ses refus (quota :
12 par billet et 60 par compte par heure, partagés par les captures du client qui tournent avant elle). **Cause non
établie après les deux tentatives.**

**Repli sur l'option B** (`25aecb81c`), comme prévu :
- annonce de la session dès l'effet, c'est-à-dire le code du run 911 (`50de92fee`) : `lib/auth/auth-state.ts`,
  `lib/auth/session-signal.ts` et `components/providers/AuthProvider.tsx` sont **identiques** à leur état du 911
  (`git diff 50de92fee` vide sur `lib/auth`, `lib/supabase`, `components/providers`) ; correctifs T1 à T4 et décision
  T3 gardés (ils y sont) ;
- option A retirée en entier : trois états, `waitForSession`, repère `data-ev-session`, `hooks/useSessionGate.ts`, les
  neuf gestes, les places réservées de la coquille, l'inscription partenaire (seul le diff de l'option A est retiré, main
  ayant changé ce fichier depuis), règles CSS ; tests `poids2-gestes` et e2e terrain n° 15 et 16 retirés ;
  `poids2-supabase` revenu à son état du 911 (test du lot modifié puis rendu, signalé) ;
- gardé : la correction du code dynamique et ses tests (n° 17 adapté : sans `data-ev-session`, la session est repérée à
  la première lecture du profil avec le jeton, `/api/auth/me`) — le défaut existe aussi avec l'annonce dès l'effet (les
  effets des cartes passent avant celui du fournisseur de session) ;
- `main` fusionné dans la branche avant (`7afd35e43`, lot 13-0 bis ; conflit de `verify.yml` réglé en gardant `poids/**`
  et `cv/**`).

**L'option A reviendra, avec sa cause corrigée, après Next 16** : le rouge de la capture du billet en vignette reste à
expliquer (journaliser les refus de `/api/tickets/[id]/offline-codes` et les sorties de `downloadIfNeeded` dans cette
capture serait le premier pas).

**Run complet de l'option B** : **955** (`25aecb81c`) puis **958** (`8933d50db`) — **ROUGE, ARRÊT SANS FUSION.**

- 955 : suites 4 lots vertes, typecheck, lint, budgets, mesure mobile valide (tentative 1) ; e2e : fumée **verte**,
  terrain n° 1 **vert**, capture `billet-vignette-hors-ligne` **verte** en clair et en sombre ; rouges : capture
  `pilotage-apercu` (permise), **e2e terrain n° 17 (mon test)** — avec l'annonce dès l'effet la session est connue 63 ms
  *avant* la première demande du code, qui part déjà avec le jeton : l'assertion « première demande sans jeton » tombait.
  Test rendu indépendant de cet ordre (`8933d50db`, invariant gardé : une seule demande du même code à la fois pendant la
  demande retenue, chaque réponse lue jusqu'au bout ; signalé). Et le contrôle responsive (ci-dessous).
- 958 : suites 4 lots vertes, typecheck, lint ; e2e : tout vert (fumée, terrain dont n° 17 : une demande, réponse lue ;
  capture du billet en vignette verte en clair et en sombre ; recette verte, sans n° 418 sur Explorer) **sauf** la capture
  `pilotage-apercu` sombre (permise) ; budgets : / 152 950, fiche 161 348, Mes billets 176 868, scanner 162 081, hors
  ligne 151 680, Explorer 163 628 octets ; mesure mobile **96 / 94 / 96** (tentative 1, valide) ; contrôle responsive
  200 résultats, 0 défaut — mais **un test rouge** :

| Run | Test | Erreur | Statut |
|---|---|---|---|
| 955 | `lot13c1.responsive.spec.ts:87` « portefeuille (deux boutons) et inscription pro avec code · **clair** » | `locator('#partenaire-code-invitation') resolved to 2 elements` sur `/partner/register?ref=…` | hors de la liste permise |
| 958 | même test, **sombre** | même erreur (premier champ rempli avec le code, second vide : page doublée après une hydratation ratée) | **même rouge de nouveau → arrêt** |

Ce test est celui du lot 13c-1 ; la page `app/partner/register/page.tsx` est **identique à `main`** sur la branche
(`git diff origin/main` vide). Le même test était rouge sur le run complet 928 du lot 13-0 bis (thème sombre), accepté
par Fallou à cette fusion comme « famille de l'erreur d'hydratation de Next 15, hors du lot ». Il n'est pas dans la liste
des rouges permis pour ce lot (n° 418 d'Explorer, capture « pilotage ») : conformément à la consigne, rien n'est relancé
de plus ni fusionné. **Décision attendue** : accepter ce rouge comme celui du 928 (la fusion se fait alors telle quelle,
sur `8933d50db`, run 958), ou autre.
