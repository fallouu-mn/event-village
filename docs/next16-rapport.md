# Lot « Dépendances » — montée en Next 16 (et fin de l'erreur d'hydratation n° 418)

Branche `deps/next16`, depuis main `7fd5f0de1`. Non fusionnée. Worktree `event-village-next16` avec son propre `node_modules`
(installé par npm, sans jonction vers `event-village-recette`). Aucune construction locale : la CI construit.

> **ARRÊT (consigne : « si aucune [construction] ne tient [les budgets], arrête-toi et montre les chiffres route par
> route »).** Next 16.4.6 ajoute environ **29 Ko gzip** de JavaScript à **toutes** les pages, en webpack comme en Turbopack ;
> aucune des six routes budgétées ne tient. La hausse est entièrement dans Next (nouveau routeur et react-dom canary), pas
> dans le code de l'application. La mesure mobile suit : Mes billets **89** (seuil 90). Les budgets n'ont pas été relevés.
> Le reste est au vert : typecheck, lint, 51 suites, CLI Supabase 3.4.0, 0 erreur d'hydratation sur 576 chargements de
> stress (1 run sur les 3 demandés). Pas de run complet (il serait rouge au poids). Décision attendue : § « Décision à
> prendre ».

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
