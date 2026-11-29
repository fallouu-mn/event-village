# Contre-vérification du lot « poids 2 » — session chargée après l'affichage

Branche auditée : `origin/poids/lot2` (e9b5064c5). Branche de la contre-vérification : `poids/cv-rouges` (jamais
fusionnée). Date : 29/11/2026. Le rapport du lot (`docs/poids2-rapport.md`) n'a servi qu'à repérer ses affirmations ;
chacune a été revérifiée dans le code et par un test.

## 1. Verdict

**Aucun trou critique ni élevé.** Le relais `lib/auth/auth-state.ts` reproduit fidèlement le contrat de
`onAuthStateChange` d'auth-js. Le banc d'essai a fait tourner **l'écouteur réel d'AuthProvider** dans 17 parcours, à la
fois sur le code d'avant le lot et sur celui du lot. Dans tous ces parcours, l'état final est identique, aucune purge ne
manque et aucune requête ne part avec l'ancien jeton. Le serveur décide seul des droits : un cookie forgé ou modifié
n'ouvre rien (§ 5, e2e).

Constats :

| | Gravité | Constat | Test |
|---|---|---|---|
| T1 | faible | Sans réseau, avec un cookie échu (jeton de plus de 10 min, le cas ordinaire en production), illisible ou d'un autre projet, AuthProvider ne reçoit **aucun** événement : `isLoading` reste vrai jusqu'au retour du réseau. Avant le lot : `INITIAL_SESSION` sans session. | `cvpoids2-trous` T1 ×3 rouges |
| T2 | faible | Cookie entre guillemets : le lot lit le compte A, @supabase/ssr ne lit rien. Le compte A est annoncé (profil lu), puis retiré au chargement du client. | `cvpoids2-trous` T2 rouge |
| T4 | moyen (probabilité faible) | Morceau `ev-supabase` en échec (réseau instable, déploiement qui retire les anciens morceaux) : si la session de A finit sans annonce (cookie expiré ou effacé par le navigateur) et que B se connecte dans un autre onglet, l'onglet où le client n'a pas pu se charger **garde l'écran et les données de A**, alors que le serveur lui répond désormais pour B. Avant le lot, auth-js recevait l'annonce et basculait l'onglet. La déconnexion, elle, est bien reçue sans le client (test 4 vert). | `e2e/cv-poids2.spec.ts` 5 rouge (témoin vert) |
| T3 | moyen, **préexistant** (hors du lot) | Page ouverte sans réseau ET sans cookie de session (cookie expiré, effacé par le navigateur ; ITP de Safari : 7 jours pour un cookie écrit par le script) : AuthProvider purge le stockage hors ligne (`sessionEnded()` vaut vrai dès qu'aucun cookie n'est là). La page hors ligne lit le billet avant la purge, puis ne l'a plus au premier retour sur la page (écran verrouillé puis rallumé). Identique avant le lot. | `cvpoids2-trous` T3 rouge |
| N1 | remarque | Le commentaire de `lib/supabase/browser.ts:14` dit que le service worker garde le morceau `ev-supabase`. C'est faux : `public/sw.js` ne garde que les morceaux cités par le HTML de `/billet/hors-ligne`. Sans conséquence, puisque rien n'est demandé hors ligne (vérifié), mais le commentaire trompe le lecteur. | lecture |

## 2. Méthode

- **Banc Node** (`tests/audit/cvpoids2/`, suite `tests/audit/cvpoids2-trous.test.ts`). Un processus par scénario et par
  mode, soit un onglet avec des modules neufs. Il utilise la vraie bibliothèque (auth-js 2.114, @supabase/ssr 0.12.5,
  realtime-js 2.114) et les vrais modules du lot. Le texte de l'écouteur d'AuthProvider est extrait de
  `components/providers/AuthProvider.tsx`, transpilé et exécuté avec des doublures qui notent chaque effet (purges,
  écran « déconnecté », profil lu, état).
  - Le faux navigateur fournit `document.cookie` (pot de cookies), `navigator.onLine` commutable et un
    `requestIdleCallback` retenu jusqu'à « page affichée ».
  - Seul GoTrue est simulé : renouvellement accepté, refusé ou réseau absent. Chaque requête est notée avec son jeton.
  - Les autres onglets sont des clients @supabase/ssr sur le même pot de cookies ; le BroadcastChannel de Node relie les
    instances d'un même processus.
  - Mode « avant » : l'AuthProvider de main (client créé au montage). Mode « après » : celui du lot.
  - Limite : les modules sont évalués d'avance pour que le temps de transpilation de tsx ne fausse pas l'ordre. Le
    morceau arrive donc aussi vite qu'un fichier en cache.
- **Vrai navigateur** (`e2e/cv-poids2.spec.ts`, phase `cvpoids2`). Il tourne sur l'application construite par le job
  « perf » de la branche, avec la base locale et les comptes de démonstration ou créés pour le test.
- **Morceaux construits** (`scripts/cv-poids2-morceaux.mjs`, même job, construction `EV_ANALYSE_POIDS=1`). Il lit le
  relevé webpack de chaque morceau du navigateur et les octets de `.next/static`.
- **Run** : rapide n° 891 (`afc84d578`, id 46260728336). Il comprend typecheck, lint, la suite du banc, la suite du lot
  et les cinq audits qui lisent AuthProvider, puis le job perf avec morceaux et e2e. Le e2e a été relancé deux fois pour corriger le banc, pas le code du lot. Au run 896, le test 2 dépassait 120 s, puis la réponse capturée appartenait à la page précédente ; au run 899 (`2b40527a0`, id 46265423541), la route est interrogée directement. Ligne : `ci-rapide: tests/audit/cvpoids2-trous.test.ts tests/schema/poids2-supabase.test.ts tests/audit/cvf2b-5-brouillon.test.ts tests/audit/cvf2b-6-deconnexion.test.ts tests/audit/cv11b-3-statique.test.ts tests/audit/cv11cb-3-statique.test.ts tests/audit/cv12b-3-statique.test.ts` + `ci-perf: oui`.

## 3. Trous, avec sortie brute, lignes en cause et correctif proposé

### T1 (faible) — sans réseau, aucune issue de session quand le cookie n'est pas lisible tel quel

Lignes : `lib/auth/auth-state.ts:116-118` (branche « cookie illisible, ou jeton presque échu ») et `:62`
(`loadClient` ne fait rien sans réseau).

Sortie brute (run local, identique en CI run 891) :

```
[CV-POIDS2] echu-hors-ligne avant [hors ligne] événements : INITIAL_SESSION ∅ @30s ; effets : sessionEnded()=false ; état {"user":null,"token":null,"profile":null,"isLoading":false,"signedOut":false} ; client chargé true
[CV-POIDS2] echu-hors-ligne apres [hors ligne] événements : aucun ; effets : aucun ; état {"user":null,"token":null,"profile":null,"isLoading":true,"signedOut":false} ; client chargé false
[CV-POIDS2] echu-hors-ligne apres [retour du réseau] événements : TOKEN_REFRESHED A A1+1 @7.3s | INITIAL_SESSION A A1+1 @7.3s ; effets : setSignedOut(false), profil(A, jeton A1+1) ; état {"user":"A","token":"A1+1","profile":"A","isLoading":false,"signedOut":false} ; client chargé true
[CV-POIDS2] illisible-hors-ligne apres [hors ligne] événements : aucun ; effets : aucun ; état {"user":null,…,"isLoading":true,…} ; client chargé false
[CV-POIDS2] autre-projet-hors-ligne apres [hors ligne] événements : aucun ; effets : aucun ; état {"user":null,…,"isLoading":true,…} ; client chargé false
  AssertionError [ERR_ASSERTION]: après le lot, sans réseau : aucun événement (0), isLoading reste true — chargement sans fin de tout écran qui attend la session
```

Portée : la seule page servie hors ligne, `/billet/hors-ligne`, ne lit pas AuthProvider ; l'effet visible est donc
faible aujourd'hui. Cependant, tout écran futur qui attend `isLoading` resterait en chargement, et « réseau présent
sans données » (navigator.onLine vrai) tente un téléchargement qui échoue sans issue. Au retour du réseau, tout reprend
correctement : renouvellement, puis `TOKEN_REFRESHED`.

Correctif proposé : quand `loadClient` ne peut rien tenter (sans réseau) ou échoue, et que rien n'a encore été annoncé,
annoncer `INITIAL_SESSION` sans session. C'est ce que fait auth-js après ses essais. Le cookie reste ; `sessionEnded()`
vaut faux, donc aucune purge. Au retour du réseau, `relayedEvent` transforme l'`INITIAL_SESSION` du client (compte A,
annoncé null) en `SIGNED_IN`, ce que la règle prévoit déjà.

### T2 (faible) — cookie entre guillemets lu autrement que par @supabase/ssr

Ligne : `lib/auth/cookie-session.ts:48` (guillemets retirés). @supabase/ssr ne les retire pas : sa lecture échoue et il
rend « aucune session ».

```
[CV-POIDS2] T2 {"cas":"valeur entre guillemets","lot":"A","ssr":"∅","accord":false}
  AssertionError [ERR_ASSERTION]: lot : A, @supabase/ssr : ∅ — compte annoncé puis retiré au chargement du client
```

Seul quelqu'un qui écrit lui-même le cookie produit ce cas ; le serveur reste juge. Les 13 autres en-têtes piégés
donnent le même compte que la bibliothèque ou laissent trancher le client (tableau § 4, G). Correctif proposé : retirer
la ligne 48, pour lire exactement comme la bibliothèque.

### T4 (moyen (probabilité faible)) — morceau du client en échec : bascule de compte non vue

Lignes : `lib/auth/auth-state.ts:141-144`. Le canal entre onglets ne relaie que `SIGNED_OUT` ; toute autre annonce
fait seulement charger le client. Lignes `:127` : sur le chemin « session du cookie », seul le retour du réseau relance
le chargement (ni `focus` ni `visibilitychange`).

Sortie brute (run 899, job perf) :

```
[e2e][cv-poids2] 5. cookie : compte B ; onglet 1 affiche A : true, B : false, écran déconnecté : false ; le serveur répond à l'onglet 1 pour : Bintacv
  ✘  5 [cvpoids2] › e2e/cv-poids2.spec.ts:240:9 › 5. session finie sans annonce puis connexion d’un autre compte dans un autre onglet, morceau du client en échec (14.7s)
    Error: onglet 1 : le compte A reste affiché alors que le navigateur est au compte B (le serveur répond pour B)
[e2e][cv-poids2] 5 témoin. cookie : compte B ; onglet 1 affiche A : false, B : true, écran déconnecté : false ; le serveur répond à l'onglet 1 pour : Bintacv
  ✓  6 [cvpoids2] › e2e/cv-poids2.spec.ts:240:9 › 5 (témoin). session finie sans annonce puis connexion d’un autre compte dans un autre onglet, morceau du client permis (15.5s)
```

Portée : l'échec du morceau suffit à le provoquer ; un seul échec suffit, puisque sur le chemin « session du cookie »
seul l'événement `online` relance le chargement. Il survient avec un réseau instable ou après un déploiement si les
anciens morceaux ne sont plus servis. Sur un téléphone partagé, B voit les données de A déjà affichées (billets,
profil), et ce que B fait dans cet onglet part sur le compte B sous un écran au nom de A. Le changement de compte
suppose une session de A finie sans annonce : `/login` renvoie un compte connecté ailleurs, et une déconnexion
normale est bien relayée.

Correctif proposé : relayer les annonces du canal comme auth-js le fait lui-même (`_notifyAllSubscribers(event.data.event,
event.data.session, false)` dans GoTrueClient) : `deliver(message.data.event, message.data.session)` pour tous les
événements, puis `loadClient`. Le message vient du même navigateur et de la même origine, exactement ce que le client
aurait relayé. Relancer aussi le chargement sur `focus` après un échec, avec une attente qui double.

### T3 (moyen, préexistant) — billets hors ligne effacés quand la page s'ouvre sans cookie et sans réseau

Lignes : `lib/auth/session-signal.ts:35` (« aucun cookie de session » compte comme « session close ») et
`components/providers/AuthProvider.tsx:228-241` (purge cvf2b 6.5). Le lot n'a rien changé ici.

```
[CV-POIDS2] hors-ligne-sans-cookie avant [hors ligne] événements : INITIAL_SESSION ∅ @17.8s ; effets : sessionEnded()=true, clearOfflineStore(true), clearAllScanMemory(), clearAllDrafts(), clearPaymentHandoffs(), clearDevicePrefs(paiement), unsubscribePush() ; …
[CV-POIDS2] hors-ligne-sans-cookie apres [hors ligne] événements : INITIAL_SESSION ∅ @11.1s ; effets : sessionEnded()=true, clearOfflineStore(true), … ; client chargé false
[CV-POIDS2] T3 effets d'AuthProvider sans réseau ni cookie : … ; billets du téléphone : 1 → 0
```

Correctif proposé, **décision à prendre** : la purge cvf2b 6.5 vise la session close à l'insu du téléphone. Le signal
du middleware (`ev-session-close=1`) suffit pour ce cas, alors que « plus de cookie du tout » couvre aussi l'expiration
par le navigateur. Deux options :

1. ne purger sur `INITIAL_SESSION` que si le signal est là ;
2. ne jamais purger sans réseau sur `/billet/hors-ligne` et laisser la purge se faire au retour du réseau.

Le prix de chaque option : un billet d'un compte fermé à distance reste affiché sur un téléphone qui n'a jamais revu le
serveur. C'est déjà le cas aujourd'hui quand le cookie est présent.

## 4. Garde-fous verts (avant = après)

Suite `tests/audit/cvpoids2-trous.test.ts`, describe G : 19 tests verts en local comme en CI (run 891). Chaque test compare
l'état final (compte, jeton, profil, chargement, écran « déconnecté »), vérifie qu'aucune purge ne manque et contrôle
les requêtes parties avec l'ancien jeton après une déconnexion.

| Scénario | Événements reçus par AuthProvider, avant → après |
|---|---|
| session valable | SIGNED_IN A, INITIAL_SESSION A → les mêmes, d'après le cookie, puis le doublon du client (ignoré : même jeton) |
| visiteur | INITIAL_SESSION ∅ + purge cvf2b 6.5 → identique, client non chargé |
| jeton échu, renouvelé | TOKEN_REFRESHED A1+1, INITIAL_SESSION → identique (client chargé tout de suite) |
| jeton échu, refusé | SIGNED_OUT + purges, INITIAL_SESSION ∅ → identique |
| jeton à 9 s / à 30 s | TOKEN_REFRESHED → à 9 s identique ; à 30 s : SIGNED_IN A1 (cookie) puis TOKEN_REFRESHED A1+1 |
| aucun moment libre, jeton à 92 s | client chargé par la minuterie d'échéance, renouvellement à temps (TOKEN_REFRESHED à 2 s) |
| autre onglet se déconnecte, client pas encore chargé ici | SIGNED_OUT (canal du relais) puis INITIAL_SESSION ∅ au chargement ; aucune requête avec A1 |
| autre onglet sans client se déconnecte (`announceSignedOut`) | SIGNED_OUT reçu sans le client |
| autre compte dans un autre onglet | SIGNED_IN B : clearOfflineStore() + clearAllDrafts(B), bascule sur B |
| visiteur, connexion dans un autre onglet | SIGNED_IN A (le canal fait charger le client) |
| « Se déconnecter » avant le chargement / sans réseau | SIGNED_OUT dans cet onglet aussi (son propre canal reçoit `announceSignedOut`), cookies effacés, aucune requête avec A1 hors révocation |
| session close par le middleware | INITIAL_SESSION ∅, sessionEnded()=true, purge (cvf2b 6.5, cv11b-3, cv11cb-3, cv12b-3) |
| session révoquée côté serveur, jeton encore valable | SIGNED_IN A avant comme après : le navigateur ne contrôle rien, le serveur refuse (e2e 1-2) |
| cookie forgé | annoncé avant comme après (auth-js ne vérifie pas non plus) ; profil lu avec le jeton forgé, refusé par le serveur |
| session valable sans réseau | annoncée ; client chargé au retour du réseau seulement |

**Point 9 : ordre réel des événements, audits qui lisent AuthProvider mot pour mot** (sortie brute) :

```
[CV-POIDS2] ordre autre-onglet-autre-compte avant : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_IN B B1
[CV-POIDS2] ordre autre-onglet-autre-compte apres : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_IN B B1 → INITIAL_SESSION B B1
[CV-POIDS2] ordre autre-onglet-deconnecte avant : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_OUT ∅
[CV-POIDS2] ordre autre-onglet-deconnecte apres : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_OUT ∅ → INITIAL_SESSION ∅
[CV-POIDS2] ordre autre-onglet-sans-client-deconnecte avant : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_OUT ∅
[CV-POIDS2] ordre autre-onglet-sans-client-deconnecte apres : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_OUT ∅ → INITIAL_SESSION ∅
[CV-POIDS2] ordre session-close-signal avant : INITIAL_SESSION ∅
[CV-POIDS2] ordre session-close-signal apres : INITIAL_SESSION ∅
[CV-POIDS2] ordre deconnexion-ici-avant-chargement avant : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_OUT ∅
[CV-POIDS2] ordre deconnexion-ici-avant-chargement apres : SIGNED_IN A A1 → INITIAL_SESSION A A1 → SIGNED_OUT ∅ → INITIAL_SESSION ∅
```

Correspondance avec les audits :

- cvf2b-5 c (SIGNED_IN d'un autre compte) → autre-onglet-autre-compte ;
- cvf2b-5 et cvf2b-6 1 (onglet 2 reçoit SIGNED_OUT) → autre-onglet-* ;
- cvf2b-6 5, cv11b-3, cv11cb-3 et cv12b-3 (page chargée sans session) → session-close-signal ;
- cvf2b-6 4 (téléchargement en vol pendant « Se déconnecter ») → deconnexion-ici-*.

Le seul ajout est un `INITIAL_SESSION` final au chargement différé du client. Il rejoue la purge sans session, ce qui
est sans effet après une déconnexion. Ces cinq suites passent sur la branche du lot : run 891, récapitulatif brut : `poids2-supabase PASS 1.3s · cvf2b-5-brouillon PASS 585ms · cvf2b-6-deconnexion PASS 23.6s · cv11b-3-statique PASS 685ms · cv11cb-3-statique PASS 464ms · cv12b-3-statique PASS 429ms`.

**Lecture du cookie** contre @supabase/ssr, 14 en-têtes bruts (cookie entier et morceaux contradictoires, morceau
manquant, morceau vide au milieu, même nom deux fois, base64 standard, JSON brut, % invalide, utilisateur sans
identifiant, `expires_at` en texte, nom en majuscules, espaces, clé `__proto__`) : jamais un **autre** compte que celui
de la bibliothèque. Les seuls écarts vont dans le sens sûr : « illisible », donc le client tranche. L'exception est T2.

## 5. Vrai navigateur, morceaux, hydratation (CI)

Run 899, job perf (application construite avec `EV_ANALYSE_POIDS=1`, base locale) : e2e **5 verts, 1 rouge (T4)** ;
morceaux : **aucune fuite** ; mesure mobile : `VERDICT : OK` (médianes 96 / 94 / 96).

**Morceaux du navigateur** (`scripts/cv-poids2-morceaux.mjs`, sortie brute) :

```
[CV-POIDS2][morceaux] relevé : 4017 lignes (morceau, fichiers, module, octets)
[CV-POIDS2][morceaux] 1. modules serveur dans un morceau du navigateur : 0
[CV-POIDS2][morceaux] 1. ui-base : 63 module(s) dans static/chunks/ui-base-a34420f8703edabf.js
[CV-POIDS2][morceaux] 1. ui-base : 16 module(s) de lib/ ou app/ (à relire : aucun ne doit lire une variable secrète)
[CV-POIDS2][morceaux] 2. 628 fichier(s) .js ; 94 nom(s) de variable serveur ; 33 valeur(s) secrète(s) du run cherchée(s)
[CV-POIDS2][morceaux] 2. noms de variables serveur trouvés : 0
[CV-POIDS2][morceaux] 2. valeurs secrètes du run trouvées : 0
[CV-POIDS2][morceaux] verdict : AUCUNE FUITE
```

Les 16 modules de `lib/` placés dans ui-base par evCommun ont été relus un à un : `notifications/action-url`,
`features/client`, `theme`, `device/device-prefs-purge`, `tickets/offline-store`, `auth/auth-state`,
`events/draft-purge`, `auth/sign-out-here`, `auth/session-signal`, `auth/cookie-session`, `scan/scan-memory`,
`supabase/browser`, `supabase/env` (clé **publique** seulement), `payments/payment-handoff-purge`, `ui/warm-when-idle`,
`notifications/channels`. Ce sont tous des modules du navigateur, déjà chargés par le layout ; aucun ne lit de
variable secrète.

**1. Cookie forgé** (identifiant de l'administrateur de démonstration, `aal2`, signature fausse) : ✓

```
[e2e][cv-poids2] 1. /api/auth/me 401 {"authenticated":false,"profile":null,"roles":[]} ; /admin/dashboard → /login (HTTP 200) ; REST 401 {"code":"PGRST301","details":"None of the keys was able to decode the JWT",… ; liens /admin sur l'accueil : 0 ; cookies de session restants : sb-127-auth-token
```

**2. Cookie modifié** (vrai jeton d'un client, identifiant, courriel et rôle de l'administrateur dans le cookie) : ✓.
Le profil et les rôles viennent du jeton ; la double authentification et les droits par rôle sont inchangés :

```
[e2e][cv-poids2] 2. /api/auth/me cookie seul : 200 profil du client (jeton)
[e2e][cv-poids2] 2. /api/auth/me 200 profil du client (jeton) rôles ["CLIENT"] ; prénom affiché : Clientcv ; liens /admin : 0 ; /admin/dashboard → / ; /api/admin/events 403
```

**3. Hydratation** : ✓, aucune erreur n° 418, 423 ou 425, et le client Supabase est absent du HTML servi :

```
visiteur / : HTTP 200 → /, 0 erreur(s) d'hydratation, ev-supabase dans le HTML : false
visiteur /events/1a10f7eb-… : HTTP 200, 0 erreur(s) d'hydratation, ev-supabase dans le HTML : false
visiteur /explore : HTTP 200, 0 erreur(s) d'hydratation, ev-supabase dans le HTML : false
visiteur /billet/hors-ligne : HTTP 200, 0 erreur(s) d'hydratation, ev-supabase dans le HTML : false
client / · /events/… · /explore · /tickets · /billet/hors-ligne : HTTP 200, 0 erreur(s) d'hydratation, ev-supabase dans le HTML : false
contrôleur /controller/scanner · / : HTTP 200, 0 erreur(s) d'hydratation, ev-supabase dans le HTML : false
```

**4. Morceau du client refusé** : ✓. La déconnexion faite dans un autre onglet est reçue, et « Se déconnecter » dans
cet onglet efface les cookies et révoque la session :

```
[e2e][cv-poids2] 4a. morceaux refusés dans l'onglet 1 : 3 ; prénom encore affiché : false ; requêtes de l'onglet 1 avec l'ancien jeton ou un cookie de session : []
[e2e][cv-poids2] 4b. cookies de session après « Se déconnecter » sans client : aucun ; révocation envoyée : http://127.0.0.1:54321/auth/v1/logout?scope=local
```

**5. Bascule de compte avec le morceau en échec** : ✘ (T4, § 3), témoin ✓.

**8. Page hors ligne** : le test terrain n° 13 du lot couvre le cas avec cookie (aucun morceau demandé hors ligne, billet
affiché, client chargé au retour du réseau). Le cas sans cookie relève de T3, préexistant ; le cas d'un cookie échu
(jeton de plus de 10 min, le cas ordinaire en production) relève de T1 : aucun téléchargement n'est tenté et rien
d'un autre compte n'apparaît, mais aucune issue de session n'est donnée avant le retour du réseau.


## 6. Points écartés après vérification

- **Hydratation par le cookie** : `readCookieSession` n'est appelé que dans `authState.onAuthStateChange`, donc dans
  l'effet d'AuthProvider, jamais pendant le rendu. L'état initial est le même côté serveur et côté navigateur
  (`isLoading` vrai, compte nul). Contrôle des six pages en § 5.
- **Fuite par evCommun** : le groupe n'existe que dans la construction du navigateur (`next.config.mjs`, garde
  `!isServer && !dev`). Il ne déplace que des modules **déjà** présents dans l'entrée du layout et dans une autre entrée
  initiale ; il ne peut pas faire entrer un module que le navigateur n'importait pas. Relevé des morceaux en § 5.
- **Cookie d'un autre projet, morceaux contradictoires, JSON piégé** : lecture conservatrice (illisible, donc le client
  tranche), sans prototype pollué (`JSON.parse`).
- **Minuterie d'échéance au-delà de 2³¹ ms** (`expires_at` forgé très loin) : le navigateur la déclenche tout de suite.
  Cela fait charger le client plus tôt, rien de plus.
- **Écritures en double ou avec un jeton échu** : aucun effet ne dépend de `session` hors d'AuthProvider (recherche des
  dépendances `[session]`). Les écritures (`EventTicketing`, `TransferModal`) prennent le jeton au clic ; le jeton
  annoncé d'après le cookie a plus de 10 s devant lui et le client est chargé avant 90 s.
- **Temps réel** : les abonnements n'existent qu'une fois le client chargé. Ils prennent le jeton par
  `auth.getSession()` (supabase-js) et passent à la clé anonyme sur SIGNED_OUT, comme avant (banc : jeton du temps réel
  jamais A1 après déconnexion). Le contrôleur retiré perd le canal par la RLS de `tickets`, que le lot n'a pas touchée.
- **Révocation avec des jetons gardés périmés** : le jeton gardé est celui du cookie lu au chargement, donc après le
  passage du middleware ; il est le plus récent.
- **Page rendue depuis le cache de retour arrière ou session fermée par le middleware dans un autre onglet** : aucun
  événement, ni avant ni après le lot (auth-js n'en émet pas quand le stockage est vide). Préexistant, sans écart.
- **Déconnexion dans cet onglet sans client** : SIGNED_OUT est bien reçu dans l'onglet lui-même. Le canal du relais
  reçoit le message d'`announceSignedOut`, car le BroadcastChannel distribue aussi aux autres objets du même document.

## 7. Idées pour la fluidité, sans risque sur la session

1. **Garder `ev-supabase` dans le service worker**, au même titre que les morceaux de la page hors ligne : un
   préchargement à basse priorité à l'installation, jamais exécuté avant le besoin. Cela supprime l'attente du
   téléchargement au premier chargement différé et règle le réseau présent sans données (T1, T4). La session n'est pas
   touchée : seul le moment où le code est disponible change.
2. **Séparer auth-js du reste** : seul le temps réel a besoin de realtime-js, postgrest-js et storage-js. Un premier
   morceau limité à la session (GoTrueClient avec le stockage de @supabase/ssr), puis le client complet sur les seules
   pages en temps réel, réduirait la tâche différée de Mes billets (64 ms au run 867). Point de vigilance : **une seule**
   instance d'auth par onglet, celle que le client complet réutilise (`accessToken`).
3. **Ne plus rejouer le doublon** : quand le client annonce la même session que le cookie (même jeton), le relais
   peut l'avaler. On évite ainsi un passage de l'écouteur et un `clearAllDrafts(A)` de plus. Le doublon de
   `INITIAL_SESSION ∅` après une déconnexion déjà relayée peut l'être aussi.
4. **`/api/auth/me` sans en-tête `Authorization`** quand le jeton est celui du cookie : le serveur relit déjà le cookie.
   On économise la construction de l'en-tête et l'on évite qu'un jeton annoncé d'après le cookie et un cookie
   renouvelé entre-temps divergent.

## 8. Fichiers de la contre-vérification

`tests/audit/cvpoids2-trous.test.ts`, `tests/audit/cvpoids2/navigateur.ts`, `tests/audit/cvpoids2/scenario.ts`,
`e2e/cv-poids2.spec.ts`, `scripts/cv-poids2-morceaux.mjs`. S'y ajoutent, pour cette branche seulement, le projet
`cvpoids2` de `playwright.config.ts`, la phase `cvpoids2` de `scripts/e2e/run-e2e.mjs` (hors des phases par défaut) et
l'étape du job perf de `.github/workflows/verify.yml`. Aucune modification du code du lot ni de ses tests.

## 9. Corrections (lot « poids 2 », branche `poids/lot2`)

Correctifs du 29/11 (décisions de Fallou), tests de cette contre-vérification repris tels quels dans la branche du lot
(`380601dd6`). Détail : `docs/poids2-rapport.md`, § 14.

| Test de l'audit | Avant (runs 891, 899) | Après | Run |
|---|---|---|---|
| `cvpoids2-trous` G (19 garde-fous, dont « visiteur ») | vert | **vert** | 904 ; local 24/24 |
| `cvpoids2-trous` T1 `echu-hors-ligne` | rouge | **vert** : `INITIAL_SESSION ∅ @1.6s ; effets : sessionEnded()=false` | 904 |
| `cvpoids2-trous` T1 `illisible-hors-ligne` | rouge | **vert** : `INITIAL_SESSION ∅ @1.3s` | 904 |
| `cvpoids2-trous` T1 `autre-projet-hors-ligne` | rouge | **vert** : `INITIAL_SESSION ∅ @1.3s` | 904 |
| `cvpoids2-trous` T2 | rouge | **vert** : `{"cas":"valeur entre guillemets","lot":"unreadable","ssr":"∅","accord":true}` | 904 |
| `cvpoids2-trous` T3 | rouge | **vert** : « billets du téléphone : 1 → 1 » | 904 |
| e2e `cv-poids2` 1 à 4 | vert | **vert** | 904 (job perf) |
| e2e `cv-poids2` 5 (T4) | rouge | **vert** : « onglet 1 affiche A : false, B : true » | 904 (job perf) |
| e2e `cv-poids2` 5 témoin | vert | **vert** | 904 |
| `cv-poids2-morceaux` | aucune fuite | **aucune fuite** | 904 |
| N1 | — | commentaire corrigé | `245ff87aa` |

Run complet final de la branche du lot : **911** (`50de92fee`) : 671/671 suites (dont `cvpoids2-trous`, 24/24), responsive, budgets, mesure 96 / 97 / 98, e2e vert
sauf la recette, acte 4 : erreur React n° 418 connue (Explorer, deux champs de recherche), arrêt sans relance (consigne).
L'e2e `cv-poids2` ne fait pas partie du job e2e (phase à la demande) : sa preuve est le run 904 (6/6)..
