# Préparation de la production — rapport
Base `origin/main` (`f6f780851`) ; 13g-1 déjà fusionné dans `main` (ses pages non retouchées). Runs complets : 1115 et 1118 ; corrections vérifiées en runs rapides ciblés (1121, 1122, 1124).
## Charge (workflow `charge`, pile locale jetable, faux SamirPay/SMS ; rejeu : `docs/passation/07-test-de-charge.md`)
(a) 900 requêtes (300 visiteurs simultanés) : 0 erreur 5xx ; médiane 109 ms, p95 2 813 ms au run 11 (1 057/2 696 ms au run 5 — variance du runner CI partagé).
(b) 200 achats / 50 places : 50 créés et confirmés, 150 `INSUFFICIENT_STOCK`, survente **0**, doublons **0**, 0 erreur ; checkout médiane 1 749 ms, p95 2 617 ms.
(c) 500 scans (10 contrôleurs × 5/s × 10 s) : 500 valides, 0 limité ; médiane 105 ms, p95 124 ms.
(d) campagne pendant (b) : 5 005 SMS gelés, 5 166 envois en 6 passages de dispatch (17,8 s), 0 échec — avec cadence de graine relevée (2 000/min ; défaut produit 100/min et budget mensuel 50 000 F = 2 500 SMS).
Trouvé et corrigé : quota scan relevé (`SCAN_PER_SCANNER_10S` 30 → 60/10 s — la porte à 5/s saturait l'ancien plafond : 40 refusés au run 4) ; seuils d'alerte d'erreurs fiabilisés ; build débarrassé de `node:crypto` dans le graphe instrumentation.
## Erreurs — migration `20270222000001_lprod_erreurs.sql`
`public.app_error_groups` et `public.app_error_events` (registre `TABLES_CLASSEES`) : messages assainis (jamais numéro, e-mail, code, jeton), regroupés par empreinte, lus sur `/admin/erreurs` (super-administrateur).
`app_error_record` alerte via la boîte d'envoi : `ADMIN_APP_ERROR` (cloche + e-mail) sur erreur nouvelle ou seuil franchi ; `ADMIN_APP_ERROR_SPIKE` (SMS seul, groupé) sur pic (20 en 10 min).
`public.retention_purge` recopiée par ajouts seuls (`REDEFINITIONS_ARGENT`) : erreurs > 30 jours purgées par la tâche `retention` existante.
Serveur : `onRequestError` ; navigateurs : script inline sans chunk (budgets JS tenus), quota 10/min/IP ; erreurs provoquées serveur et navigateur prouvées en suite parcours. Point d'entrée externe : `SENTRY_DSN` documenté, aucun SDK ajouté.
## CSP — bloquante
`Content-Security-Policy` avec la liste minimale relevée en mode rapport (Stadia, Supabase, lecteurs vidéo) + `media-src blob:` pour la caméra ; aucun nonce, pages toujours statiques ; violations toujours rapportées à `/api/csp-report`.
Relevé e2e du run 1118 : une seule violation (`script-src eval` sur `/login`) ; aucune page cassée dans l'e2e complet ni le responsive.
## Runs
Run 1118 : typecheck/lint verts, budgets JS verts, perf mobile 94/92/91 (≥ 90), responsive vert ; lots tests 3 (recette-matrice) et 4 (notif-modeles) rouges puis corrigés et verts en rapide.
Reste rouge au run 1118 : e2e recette acte 4 (deux champs de recherche même libellé sur `/explore`) — aucun fichier de ce lot ne touche Explorer ; à rejouer sur `main` avant fusion.
Budget : 2 runs complets consommés comme prescrit ; le reste en runs rapides et workflow `charge` dédié. Pas de fusion sans feu vert de Fallou.
## Migrations
Une seule : `20270222000001_lprod_erreurs.sql`, non portée au manifeste (ajout au commit de fusion, comme prescrit) ; préfixe `_lprod_`, horodatage au-dessus de 13g-1 (`20270220…`) déjà fusionné.
## À surveiller par l'hébergeur
Pendant (b) : verrous et latences en base ; sous (a) : CPU du serveur. En continu : `[CSP-REPORT]` dans les journaux et `/admin/erreurs` après chaque pic de trafic.
Campagnes : fenêtre 9 h–20 h Dakar revérifiée à chaque envoi ; budget SMS mensuel par défaut = 2 500 SMS — à relever avant une campagne de 5 000.
