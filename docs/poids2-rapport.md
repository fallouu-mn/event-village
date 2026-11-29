# Lot « poids 2 » — faire de la place pour Next 16 (et mettre Mes billets à l'abri)

Branche `poids/lot2`, partie de `main` à `e916d008c` (lot « avis » phase 2 déjà fusionné). Worktree `event-village-poids2`,
`node_modules` en jonction vers `event-village-recette`. **Non fusionnée.** Aucune migration, aucune dépendance ajoutée,
montée ni retirée (`package.json` et `package-lock.json` inchangés). Aucune construction locale : la CI construit.

[[ETAT]]

## À lire en premier

[[A_LIRE]]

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

[[PISTES_DETAIL]]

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

[[SUPABASE_GAIN]]

## 3. Piste 2 — modules en double entre le layout et les pages

[[DOUBLONS]]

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

[[MES_BILLETS]]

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

[[MESURE]]

## 8. Preuve pour Next 16

[[NEXT16]]

## 9. Captures comparées

[[CAPTURES]]

## 10. Runs

[[RUNS]]

## 11. Tests ajoutés ou modifiés

**Ajoutés**
- `tests/schema/poids2-supabase.test.ts` : graphe statique du navigateur (aucun chemin vers `lib/supabase/client.ts`,
  aucune valeur de `@supabase/*`, un seul `import()`), cookie écrit par la **vraie** `@supabase/ssr` relu à l'identique
  (ordinaire, découpé en morceaux, accents, JSON brut), cookies abîmés, règle de relais, relais dans un faux navigateur,
  canal entre onglets, `AuthProvider`. Le test sait échouer (mutation : import statique ajouté → rouge).
- `tests/schema/poids2-doublons.test.ts` : règle `sharedWithLayout` sur un faux graphe des morceaux.
- e2e `terrain.spec.ts` n° 13 : réseau coupé sur la page hors ligne.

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
