# 01 — Déployer l'application sur votre serveur

Pour l'équipe qui héberge Event Village. Le détail historique reste dans `docs/deploiement-projet-neuf.md` (les numéros
de section entre parenthèses y renvoient). Ce document dit **quoi faire**, dans l'ordre.

## 1. Architecture

```
 Téléphones et navigateurs
          │ HTTPS (443)
          ▼
 ┌──────────────────────┐        ┌───────────────────────────────┐
 │ Proxy (Nginx, Caddy) │        │ Supabase (projet du client)   │
 │ certificat, HSTS     │        │  Postgres + RLS + fonctions   │
 └─────────┬────────────┘        │  Auth (sessions, e-mails)     │
           │ HTTP local (3000)   │  Storage (3 compartiments)    │
           ▼                     │  pg_cron + pg_net ────────────┼──┐ toutes les minutes :
 ┌──────────────────────┐  SQL   │                               │  │ POST /api/cron/*
 │ Next.js 16 (Node 22) │◄──────►│                               │  │ (en-tête Authorization)
 │ `next start`         │        └───────────────────────────────┘  │
 │ pages + /api/*       │◄────────────────────────────────────────────┘
 └──┬────────┬────────┬─┘
    │        │        │  appels sortants (HTTPS)
    ▼        ▼        ▼
 SamirPay  MTarget  Resend          + tuiles Stadia (chargées par le navigateur)
 (Wave,    (SMS)    (e-mails)       + push web (serveurs des navigateurs)
 Orange
 Money) ──► webhook : POST /api/webhooks/samirpay?t=<jeton>
```

Un seul processus Node suffit au lancement. Aucun état n'est gardé en mémoire entre deux requêtes : plusieurs instances
derrière le proxy fonctionnent sans réglage (la base sert de verrou).

## 2. Prérequis

- [ ] **Node 22 LTS** (minimum 20.9, `package.json` → `engines` ; la CI construit en Node 22). npm 10.
- [ ] **Mémoire** : 4 Go libres pour la construction (`next build --webpack`) ; 1 Go suffit pour faire tourner
      l'application. Sur une petite machine, construire ailleurs (même Node, même système) et copier le dossier.
- [ ] Système Linux x64 ou arm64 : `sharp` (photos de profil, images) installe le binaire de la plate-forme à `npm ci`.
- [ ] Un nom de domaine en HTTPS. **`NEXT_PUBLIC_APP_URL` : 27 caractères au plus** (par exemple
      `https://eventvillage.net`, 24 caractères ; `https://app.eventvillage.net` en ferait 28 : refusée), sinon le serveur refuse de démarrer en production (les liens des SMS doivent tenir
      dans un seul SMS).
- [ ] Fuseau horaire : aucun réglage exigé. Le code calcule l'heure de Dakar lui-même (`Africa/Dakar`, UTC+0). Laisser le
      serveur en UTC.

## 3. Construire et démarrer

```bash
git clone <dépôt> event-village && cd event-village
npm ci                       # installe tout, y compris de quoi construire
cp .env.example .env.local   # puis remplir (section 5) ; ne jamais versionner ce fichier
npm run build                # = next build --webpack (lit les variables NEXT_PUBLIC_*)
npm run start                # = next start, port 3000 (PORT=xxxx pour un autre)
```

- [ ] **Les variables `NEXT_PUBLIC_*` sont figées à la construction** : les changer impose de reconstruire.
- [ ] Mode `standalone` : **non activé** (`next.config.mjs` n'a pas `output: 'standalone'`). On déploie le dossier
      entier avec `node_modules` et `.next`. Pour l'activer plus tard, il faudra copier `public/` et `.next/static` à côté
      du serveur produit, et le tester : ce n'est pas fait.
- [ ] Gestionnaire de processus : `pm2`, `systemd` ou un conteneur. Redémarrage automatique en cas d'arrêt.
- [ ] La compression est faite par Next (`compress: true`) : ne pas recompresser au proxy les réponses déjà compressées.

## 4. Proxy, HTTPS, adresse de santé

- [ ] Le proxy termine le HTTPS et transmet à `http://127.0.0.1:3000` avec `Host`, `X-Forwarded-For`,
      `X-Forwarded-Proto: https`.
- [ ] `CLIENT_IP_SOURCE` : `x-forwarded-for` si le proxy **réécrit** cet en-tête (valeur posée par lui, pas recopiée du
      client), sinon `x-real-ip`. Les limites anti-abus (SMS, connexion) comptent par IP : une mauvaise source les rend
      inefficaces.
- [ ] Taille des envois : 10 Mo (pièces des partenaires). Nginx : `client_max_body_size 12m;`.
- [ ] L'application pose déjà HSTS et les en-têtes de sécurité ; ne pas les doubler avec des valeurs contraires.
- [ ] **Adresse de santé** : `GET /api/features`. Réponse **200** avec `{"halls":…,"tables":…,"orders":…}` :
      application et base répondent. **503** : la base est injoignable. Aucune authentification, aucune donnée
      personnelle. À utiliser pour la surveillance et le proxy.

## 5. Variables d'environnement

Les valeurs ne s'écrivent **que** dans le gestionnaire de secrets de l'hébergeur (jamais dans le dépôt, un ticket ou un
message). Liste identique à `.env.example` (un test le vérifie) ; commentaires et valeurs par défaut dans ce fichier.

**Obligatoires** (sans elles, le serveur refuse de démarrer). Les trois secrets maison font au moins 32 caractères, tous
différents (`openssl rand -hex 32`) :

`NEXT_PUBLIC_SUPABASE_URL` · `NEXT_PUBLIC_SUPABASE_ANON_KEY` · `SUPABASE_SERVICE_ROLE_KEY` · `NEXT_PUBLIC_APP_URL` ·
`SAMIRPAY_API_URL` · `SAMIRPAY_API_KEY` · `SAMIRPAY_SECRET_KEY` · `MTARGET_USERNAME` · `MTARGET_PASSWORD` ·
`OTP_HASH_SECRET` · `TICKET_TOTP_MASTER_KEY` · `REGISSEUR_PIN_KEY`

**Obligatoire en exploitation** : `CRON_SECRET` (sans elle, les tâches planifiées reçoivent 503).

**Suivi des erreurs** : `SENTRY_DSN` est facultatif — sans elle, les erreurs du serveur et des
navigateurs sont gardées en base par l'application (`/admin/erreurs`, super-administrateur) ;
elle sert de point d'entrée si un service externe est branché un jour (lot « Préparation de la production »).

**Services facultatifs** (le service s'éteint proprement sans elles) :

- e-mails : `RESEND_API_KEY` · `NOTIFICATION_FROM_EMAIL` · `SUPPORT_EMAIL` (document 04) ;
- push web : `VAPID_PUBLIC_KEY` · `VAPID_PRIVATE_KEY` · `VAPID_SUBJECT` · `PUSH_TIMEOUT_MS` ·
  `PUSH_ENDPOINT_ALLOWED_ORIGINS` ;
- SMS : `MTARGET_SENDER` · `MTARGET_SERVICE_ID` · `MTARGET_API_URL` · `MTARGET_TIMEOUT_MS` (document 03) ;
- paiement : `SAMIRPAY_WEBHOOK_SECRET` · `SAMIRPAY_TIMEOUT_MS` ;
- carte : `NEXT_PUBLIC_MAP_TILE_URL` · `NEXT_PUBLIC_MAP_TILE_URL_DARK` · `NEXT_PUBLIC_MAP_TILE_ATTRIBUTION` ·
  `NOMINATIM_URL` · `NOMINATIM_CONTACT` ;
- liens mobiles (lot 13g-1, document 05) : `MOBILE_APPLE_APP_ID` · `MOBILE_ANDROID_PACKAGE_NAME` ·
  `MOBILE_ANDROID_SHA256_CERT_FINGERPRINTS` ;
- divers : `SUPABASE_AUTH_HOOK_SECRET` (seulement si le hook SMS de Supabase Auth est activé, il ne l'est pas) ·
  `ADMIN_IDLE_TIMEOUT_MINUTES` · `CLIENT_IP_SOURCE`.

**Réglages du rapprochement des paiements** (défauts adaptés, ne changer que sur conseil) :
`PAYMENT_RECONCILE_MIN_AGE_MINUTES` · `PAYMENT_PENDING_MAX_AGE_MINUTES` · `PAYMENT_LATE_SUCCESS_WINDOW_HOURS` ·
`PAYMENT_RECONCILE_BATCH` · `STATUS_POLL_RECONCILE_SECONDS`

**Limites anti-abus** (défauts adaptés ; à baisser en cas d'attaque) :
`SMS_OTP_PER_PHONE_15MIN` · `SMS_OTP_PER_PHONE_DAY` · `SMS_OTP_PER_IP_HOUR` · `SMS_OTP_PER_IP_DAY` · `SMS_PER_PHONE_DAY` ·
`SMS_PER_PHONE_DAY_OPTIONAL` · `SMS_GLOBAL_DAILY_CAP` · `SMS_PER_ACCOUNT_DAY` · `SMS_GLOBAL_OTP_RESERVED_PERCENT` ·
`SMS_OTP_NEW_NUMBER_DAILY_CAP` · `TRANSFER_PER_TICKET_DAY` · `TRANSFER_PER_ACCOUNT_DAY` · `INVITATION_PER_ACCOUNT_DAY` ·
`DOCUMENT_UPLOADS_GLOBAL_DAY` · `PARTNER_IMAGE_UPLOADS_PER_ACCOUNT_HOUR` · `PLACE_SEARCHES_PER_ACCOUNT_HOUR` ·
`SCAN_PER_SCANNER_10S` · `LIVE_CODE_PER_USER_MIN` · `RESOLVE_PHONE_PER_IP_HOUR` · `VERIFY_OTP_PER_PHONE_15MIN` ·
`CONTROLLER_SETUP_PER_PHONE_HOUR` · `PARTNER_REGISTER_PER_IP_HOUR` · `INVITE_PER_PARTNER_HOUR` · `INVITE_PER_PHONE_DAY` ·
`REGISSEUR_PIN_PER_SHIFT_15MIN` · `WITHDRAWAL_REQUEST_PER_USER_HOUR` · `COUNTER_RECEIPT_PER_SHIFT_DAY` ·
`SCAN_INCIDENT_REPORT_PER_SCANNER_MIN` · `SCAN_INCIDENT_LOG_PER_SCANNER_MIN` · `OFFLINE_CODES_PER_TICKET_HOUR` ·
`OFFLINE_CODES_PER_USER_HOUR` · `SCAN_LOOKUP_PER_SCANNER_MIN` · `DOCUMENT_UPLOADS_PER_IP_HOUR` ·
`INVITATION_PER_EVENT_HOUR` · `INVITATION_PER_PHONE_DAY` · `GUEST_LIST_SEARCH_PER_SCANNER_HOUR` ·
`PHONE_CHANGE_PER_ACCOUNT_DAY` · `AVATAR_UPLOADS_PER_ACCOUNT_HOUR` · `PUSH_SUBSCRIBE_PER_USER_HOUR` ·
`PUSH_TEST_PER_USER_HOUR` · `CHECKOUT_PER_USER_15MIN` · `CHECKOUT_PER_USER_DAY` · `CLAIM_FREE_PER_USER_HOUR` ·
`PASSWORD_CONFIRM_PER_ACCOUNT_15MIN` · `PASSWORD_LOGIN_PER_IP_HOUR` · `EMAIL_VERIFY_PER_ACCOUNT_HOUR` ·
`EMAIL_VERIFY_PER_ADDRESS_DAY`

**Développement seulement, à ne JAMAIS poser en production** :
`EV_INTEGRATIONS` · `EV_DEV_FAKE_SERVICES_URL` · `EV_DEV_FAKE_PORT` · `EV_DEV_APP_PORT` · `EV_DEV_PROJECT_REF` ·
`EV_DEV_SEED_PASSWORD` · `EV_DEV_TUNNEL_URL`

## 6. Tâches planifiées `/api/cron/*`

Chaque route attend `POST` (ou `GET`) avec l'en-tête **`Authorization: Bearer <CRON_SECRET>`**. Réponses : 200 fait ;
401 secret faux ; 503 `CRON_SECRET` absent du serveur. Les routes supportent un double appel (sans danger, mais charge
doublée) : **un seul planificateur à la fois**.

| Route | Fréquence (UTC = Dakar) | Si elle s'arrête |
|---|---|---|
| `notifications-dispatch` | chaque minute | plus aucun SMS, e-mail, push ni cloche (tout reste en file et part à la reprise) |
| `payments-reconcile` | toutes les 5 min | **paiements non confirmés** quand le webhook manque, places bloquées, remboursements non suivis |
| `reminders` | toutes les 5 min (1, 6, 11…) | rappels de la veille et d'avant le début non créés (perdus après 15 min) |
| `events-finish` | toutes les 15 min (3, 18…) | événements jamais « terminés » : fonds des organisateurs bloqués, avis non demandés |
| `tables` | toutes les 5 min (3, 8…) | réservations de table jamais expirées ni libérées |
| `orders` | toutes les 5 min (3, 8…) | commandes impayées ou sans réponse jamais annulées (stock bloqué) |
| `stock-reservations` | chaque heure à :07 | réservations de stock échues gardées (aussi purgées par le rapprochement) |
| `ticket-transfers` | chaque heure à :17 | transferts non acceptés jamais expirés |
| `moratoriums` | chaque heure à :27 | moratoires des salles non appliqués |
| `referral-commissions` | chaque heure à :37 | commissions affichées « en attente » trop longtemps (le solde reste juste) |
| `retention` | chaque heure à :47 | durées de conservation non appliquées : **mise en ligne refusée** (`npm run verif:conservation`) |

**Recommandé : planification par la base** (pg_cron, indépendant du serveur) : `supabase/ops/schedule-crons.sql`, après
avoir créé les secrets Vault `ev_app_url` et `ev_cron_secret` (§ 7.2). Elle ajoute la purge nocturne de l'historique
(`ev_cron_history_purge`, 03:30).

**Ou crontab du serveur** (après `supabase/ops/unschedule-crons.sql`). Le secret est lu dans un fichier lisible par le
seul compte du service, jamais écrit dans la ligne de commande :

```cron
# /etc/cron.d/event-village — fichier /etc/event-village/cron.env : CRON_SECRET=… (chmod 600)
* * * * *    ev  /opt/event-village/scripts-cron/appel.sh notifications-dispatch
1-59/5 * * * * ev /opt/event-village/scripts-cron/appel.sh reminders
*/5 * * * *  ev  /opt/event-village/scripts-cron/appel.sh payments-reconcile
3-59/15 * * * * ev /opt/event-village/scripts-cron/appel.sh events-finish
3-59/5 * * * * ev /opt/event-village/scripts-cron/appel.sh tables
3-59/5 * * * * ev /opt/event-village/scripts-cron/appel.sh orders
7 * * * *    ev  /opt/event-village/scripts-cron/appel.sh stock-reservations
17 * * * *   ev  /opt/event-village/scripts-cron/appel.sh ticket-transfers
27 * * * *   ev  /opt/event-village/scripts-cron/appel.sh moratoriums
37 * * * *   ev  /opt/event-village/scripts-cron/appel.sh referral-commissions
47 * * * *   ev  /opt/event-village/scripts-cron/appel.sh retention
```

```bash
#!/bin/sh
# appel.sh <route> — l'en-tête est passé par un fichier temporaire, jamais en argument visible (ps)
. /etc/event-village/cron.env
h=$(mktemp) && printf 'Authorization: Bearer %s\n' "$CRON_SECRET" > "$h"
curl -fsS -m 55 -X POST -H @"$h" "https://eventvillage.net/api/cron/$1" > /dev/null; rc=$?
rm -f "$h"; exit $rc
```

La purge de l'historique de pg_cron n'existe pas dans ce mode (rien à purger).

## 7. Webhook SamirPay

- [ ] Rien à déclarer chez SamirPay : chaque paiement transmet son adresse de retour
      `https://<domaine>/api/webhooks/samirpay?t=<jeton du paiement>` (d'où un `NEXT_PUBLIC_APP_URL` définitif).
- [ ] Signature (facultative) : `SAMIRPAY_WEBHOOK_SECRET` doit être posé **des deux côtés ou d'aucun** (§ 6.1). Sinon
      chaque avis est refusé (401) et les paiements ne sont confirmés que par `payments-reconcile`, toutes les 5 minutes.
- [ ] **Passage du mode test à la production** : `SAMIRPAY_API_URL` passe de `https://sandbox.samirpay.com/samirpays` à
      `https://app.samirpay.com/samirpays` ; clés de production dans `SAMIRPAY_API_KEY` et `SAMIRPAY_SECRET_KEY` ;
      redémarrer. Puis un achat réel de faible montant par Wave et par Orange Money, et le contrôle :
      `select result, count(*) from payment_webhook_events where first_received_at > now() - interval '1 day' group by result;`
      (aucune ligne `REJECTED_SIGNATURE`).
- [ ] Le solde du compte SamirPay doit couvrir les remboursements et les retraits (versements bloqués visibles dans
      Administration > Finance > « Versements à reprendre »).

## 8. Mettre à jour sans coupure, revenir en arrière

Mise à jour :

1. [ ] Lire le rapport du lot (`docs/*-rapport.md`) : migrations à appliquer, variables nouvelles.
2. [ ] Nouvelle version dans un **nouveau dossier** (`/opt/event-village/releases/<date>`) : `npm ci`, `.env.local`,
       `npm run build`. L'ancienne version tourne pendant ce temps.
3. [ ] Migrations (document 02, § 3) **avant** de basculer : elles sont écrites pour que l'ancienne version continue de
       marcher pendant quelques minutes.
4. [ ] Bascule : lien `current` vers le nouveau dossier, puis `pm2 reload event-village` (redémarrage sans coupure quand
       deux instances tournent) ou démarrage du nouveau processus sur un autre port puis bascule du proxy.
5. [ ] Contrôle : `/api/features` répond 200 ; Administration > Notifications : des envois dans la minute.

Retour en arrière :

- [ ] Repointer `current` vers le dossier précédent et recharger. Durée : moins d'une minute.
- [ ] **Les migrations ne se défont pas** : une erreur se corrige par une migration nouvelle. Ne jamais supprimer une
      migration appliquée ni modifier un fichier de `supabase/migrations`.

## 9. Journaux et sauvegardes

- [ ] Journaux de l'application : sortie standard de `next start` (`pm2 logs`, `journalctl -u event-village`). Les
      lignes commencent par `[API …]`, `[cron …]`, `[démarrage]`. Aucun code à usage unique ni texte de SMS n'y est écrit.
      Garder 30 jours.
- [ ] Journaux de la base : tableau de bord Supabase, **Logs** (API, Postgres, Auth).
- [ ] Supervision métier : Administration > **Notifications** (échecs, envois incertains), **Finance** (versements à
      reprendre), **Signalements**.
- [ ] Sauvegardes : celles de Supabase (quotidiennes dès l'offre Pro ; activer la restauration à un instant donné,
      « PITR », pour l'argent). **Les fichiers du stockage ne sont pas dans ces sauvegardes** : les copier à part
      (compartiment `partner_documents` au minimum), chaque semaine.
- [ ] Faire un essai de restauration sur un projet de test avant l'ouverture.
