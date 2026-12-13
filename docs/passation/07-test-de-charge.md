# 07 — Test de charge : rejouer les scénarios

Lot « Préparation de la production », décision 1. Outil : **aucun ajout** — un script Node
(`scripts/loadtest/run.mjs`, `fetch` natif) et une graine (`scripts/loadtest/seed-charge.mjs`).
Workflow CI dédié : `.github/workflows/charge.yml` (déclenchement manuel ou push `prod/**`),
qui rejoue tout sur une pile locale jetable et publie `.loadtest/results.json` en artefact.

## Les quatre scénarios

| | Scénario | Ce qui est mesuré |
|---|---|---|
| a | 300 visiteurs simultanés : accueil, Explorer, fiche d'un événement (3 pages chacun) | latence par page (médiane, p95, max), erreurs 5xx |
| b | 200 achats dans la même minute sur un événement presque complet (50 places restantes), paiement au **faux SamirPay** complété par le webhook réel | latence checkout, créés / refusés (motifs), confirmés, **survente = 0**, **doubles confirmations = 0** |
| c | 10 contrôleurs à 5 billets/seconde chacun pendant 10 s (500 scans, codes TOTP calculés comme au scanner) | latence par scan, répartition des résultats (`ok`, refus, 429…) |
| d | Campagne de 5 000 destinataires (SMS) lancée **pendant** (b) : passages du cron de dispatch en boucle | durée totale, envois/échecs, latence des passages, effet sur (b) |

SMS et e-mails sont simulés (faux services locaux ou de préproduction). Paiements : jamais le vrai
SamirPay — l'application doit pointer `SAMIRPAY_API_URL` sur le faux service pendant le test.

## Seuils visés (préproduction)

- **(a)** erreurs 5xx = **0** ; médiane < 800 ms, p95 < 2 500 ms par page sur le matériel de préproduction.
- **(b)** survente = **0** et doubles confirmations = **0** (durs, sans discussion) ; 5xx = **0** ;
  confirmés ≤ places restantes ; p95 du checkout < 3 000 ms (appel au faux SamirPay inclus).
- **(c)** 500 scans traités, **aucun 429** à 5/seconde et par contrôleur (le quota par défaut
  `SCAN_PER_SCANNER_10S=60` couvre 50 scans par fenêtre de 10 s) ; p95 < 1 000 ms.
- **(d)** 5 000 destinataires atteints, échecs d'envoi < 1 % ; les chiffres de (b) restent dans
  leurs seuils pendant la campagne. Noter la durée totale : c'est elle qui dimensionne la fenêtre d'envoi.

Des chiffres locaux ou CI servent à trouver les verrous et les erreurs ; seuls les chiffres de
préproduction (matériel de l'hébergeur, base hébergée) font foi pour les seuils de latence.

## Rejeu en local ou en CI (pile jetable)

En CI, c'est le workflow `charge` : il monte Supabase locale, applique les migrations,
`seed:test`, la graine de charge, construit, démarre l'application (`next start`) et les faux
services, puis lance le script. En local, mêmes étapes :

```bash
supabase start
supabase db reset
npm ci
npm run seed:test
# .env.test depuis les valeurs de `supabase status -o env` (.env.test.example comme modèle),
# .env.e2e dérivé comme dans .github/workflows/charge.yml (faux services, secrets du run)
EV_LOAD_ENV_FILE=.env.e2e node scripts/loadtest/seed-charge.mjs
set -a; . ./.env.e2e; set +a
npm run build
nohup node scripts/e2e/fake-services.mjs &
nohup node scripts/e2e/start-app.mjs &
node scripts/loadtest/run.mjs            # tous les scénarios ; --scenario=a,b = sous-ensemble
cat .loadtest/results.json
```

La graine réutilise l'événement publié de la graine de test et le remplit : 700 billets déjà émis,
50 places restantes, 200 acheteurs et 10 contrôleurs connectables, 5 000 destinataires consentants,
une campagne confirmée (SMS). Elle **refuse toute base non locale** sans `EV_LOAD_ALLOW_REMOTE=1`.

## Rejeu contre la préproduction (hébergeur)

1. Préproduction **jetable et dédiée au test**, avec les fixtures (`npm run seed:test` y a tourné),
   le faux SamirPay et le faux SMS comme cibles de `SAMIRPAY_API_URL` / `MTARGET_API_URL` de
   l'application. Jamais contre la production, jamais avec les vrais fournisseurs.
2. `EV_LOAD_ALLOW_REMOTE=1 EV_LOAD_ENV_FILE=<env de la préproduction> node scripts/loadtest/seed-charge.mjs`
   puis `EV_LOAD_ALLOW_REMOTE=1 EV_LOAD_BASE_URL=<application de préproduction> node scripts/loadtest/run.mjs`.
3. Pendant (b)+(d), surveiller côté hébergeur : CPU/charge du serveur d'application, connexions et
   verrous de la base (`pg_stat_activity`, attentes `lock` / `idle in transaction`), latence des
   requêtes lentes de Supabase, et les journaux de l'application (erreurs 5xx, `[CSP-REPORT]`).
4. Comparer `.loadtest/results.json` aux seuils ci-dessus. Un écart sur (b) (survente, doublon)
   ou un 5xx en série est bloquant ; un p95 au-delà du seuil se documente avec les causes relevées
   (requêtes refusées en file, CPU saturée, base en attente de verrou) avant tout réglage.

## Pièges connus (lus dans le code avant le premier run)

- Connexions : quota de 30 connexions mot de passe par IP et par heure (`PASSWORD_LOGIN_PER_IP_HOUR`).
  Le script porte une adresse `X-Forwarded-For` par visiteur virtuel, comme de vrais visiteurs
  derrière l'hébergeur ; ne pas le lancer depuis une seule IP réelle sans relais qui réécrit l'en-tête.
- Scan : le quota historique de 30 scans/10 s par scanneur plafonnait la porte à 3 billets/seconde ;
  le défaut est passé à 60 (lot « Préparation de la production »). Vérifier la valeur déployée.
- Le scénario (b) consomme des places : rejouer la graine (base remise à zéro) entre deux runs (b).

## Résultats

Run de référence du lot « Préparation de la production » (workflow `charge`, run 11,
13/12/2026, pile locale jetable sur runner CI partagé — ordres de grandeur, variance
notable d'un run à l'autre) :

- **(a)** 900 requêtes, 0 erreur 5xx ; médiane 109 ms, p95 2 813 ms (run 5 : 1 057/2 696 ms).
- **(b)** 200 achats simultanés pour 50 places : 50 créés, 50 confirmés au faux SamirPay,
  150 refus `INSUFFICIENT_STOCK`, **survente 0, doubles confirmations 0**, 0 erreur ;
  checkout médiane 1 749 ms, p95 2 617 ms.
- **(c)** 500 scans (10 contrôleurs × 5/s × 10 s) : 500 valides, 0 limité ;
  médiane 105 ms, p95 124 ms. (Au run 4, quota hérité de 30/10 s : 40 scans refusés.)
- **(d)** campagne lancée pendant (b) : 5 005 SMS gelés (5 000 destinataires de graine
  + comptes de fixture consentants), 5 166 envois en 6 passages de dispatch (17,8 s),
  0 échec. Deux conditions de produit à connaître : la campagne ne part qu'entre 9 h et
  20 h (heure de Dakar, revérifié à chaque envoi), et la cadence de mise en file par
  défaut (100/min) comme le budget mensuel par défaut (50 000 F, soit 2 500 SMS à 20 F)
  bornent une vraie campagne de 5 000 — la graine relève ces deux réglages pour mesurer
  le débit, pas l'attente.

Les latences CI incluent un runner partagé et une Supabase locale : elles servent à trouver
verrous et erreurs, pas à fixer les seuils de préproduction (section « Seuils visés »).
