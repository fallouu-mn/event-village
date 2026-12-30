#!/usr/bin/env bash
# Réglages locaux du tournage : mêmes blocs que .github/workflows/verify.yml (.env.e2e et .env.test). Instance Supabase jetable, faux
# services, secrets aléatoires du run, jamais affichés.
set -euo pipefail
supabase status -o env > /tmp/supabase-e2e.env
set -a
# shellcheck disable=SC1091
. /tmp/supabase-e2e.env
set +a
ANON="${ANON_KEY:-${PUBLISHABLE_KEY:-}}"
SERVICE="${SERVICE_ROLE_KEY:-${SECRET_KEY:-}}"
if [ -z "${API_URL:-}" ] || [ -z "$ANON" ] || [ -z "$SERVICE" ] || [ -z "${DB_URL:-}" ]; then
  echo "Impossible de lire API_URL / ANON_KEY / SERVICE_ROLE_KEY / DB_URL depuis supabase status"; exit 1
fi
# Secrets propres à ce run (jamais en dur, jamais affichés) : masqués dans les journaux
gen() { openssl rand -hex 32; }
SP_KEY="$(gen)"; SP_SECRET="$(gen)"; MT_USER="e2e-$(openssl rand -hex 6)"; MT_PASS="$(gen)"
HOOK_SECRET="$(gen)"; CRON_SECRET_E2E="$(gen)"; OTP_SECRET="$(gen)"; TOTP_KEY="$(gen)"; PIN_KEY="$(gen)"
# Lot 6 (contrat P4) : paire VAPID P-256 générée pour ce run (clé publique non compressée et clé privée, base64url)
VAPID_PAIR="$(node -e "const c=require('crypto');const k=c.generateKeyPairSync('ec',{namedCurve:'prime256v1'});const p=k.publicKey.export({format:'jwk'});const d=k.privateKey.export({format:'jwk'}).d;process.stdout.write(Buffer.concat([Buffer.from([4]),Buffer.from(p.x,'base64url'),Buffer.from(p.y,'base64url')]).toString('base64url')+' '+d)")"
VAPID_PUB="${VAPID_PAIR%% *}"; VAPID_PRIV="${VAPID_PAIR##* }"
if [ "${#VAPID_PUB}" -ne 87 ] || [ "${#VAPID_PRIV}" -ne 43 ]; then echo "Paire VAPID générée invalide"; exit 1; fi
for v in "$SP_KEY" "$SP_SECRET" "$MT_PASS" "$HOOK_SECRET" "$CRON_SECRET_E2E" "$OTP_SECRET" "$TOTP_KEY" "$PIN_KEY" "$VAPID_PRIV"; do
  echo "::add-mask::${v}"
done
umask 077
{
  echo "# Généré par la CI (verify.yml, lot 5.1) : instance Supabase locale, faux services, secrets aléatoires du run"
  echo "NEXT_PUBLIC_SUPABASE_URL=${API_URL}"
  echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=${ANON}"
  echo "SUPABASE_SERVICE_ROLE_KEY=${SERVICE}"
  echo "SUPABASE_DB_URL=${DB_URL}"
  # localhost : le middleware de Next redirige vers localhost (NextURL réécrit 127.x) ; le serveur écoute sur 127.0.0.1
  echo "NEXT_PUBLIC_APP_URL=http://localhost:3000"
  echo "E2E_APP_PORT=3000"
  echo "E2E_FAKE_SERVICES_PORT=4010"
  echo "E2E_FAKE_SERVICES_URL=http://127.0.0.1:4010"
  echo "SAMIRPAY_API_URL=http://127.0.0.1:4010/samirpay"
  echo "SAMIRPAY_API_KEY=${SP_KEY}"
  echo "SAMIRPAY_SECRET_KEY=${SP_SECRET}"
  echo "SAMIRPAY_TIMEOUT_MS=5000"
  echo "MTARGET_API_URL=http://127.0.0.1:4010/mtarget/messages"
  echo "MTARGET_USERNAME=${MT_USER}"
  echo "MTARGET_PASSWORD=${MT_PASS}"
  echo "MTARGET_SENDER=EVE2E"
  echo "RESEND_API_KEY="
  echo "NOTIFICATION_FROM_EMAIL=notifications@e2e.eventvillage.local"
  echo "SUPPORT_EMAIL=support@e2e.eventvillage.local"
  echo "SUPABASE_AUTH_HOOK_SECRET=${HOOK_SECRET}"
  echo "CRON_SECRET=${CRON_SECRET_E2E}"
  echo "OTP_HASH_SECRET=${OTP_SECRET}"
  echo "TICKET_TOTP_MASTER_KEY=${TOTP_KEY}"
  echo "REGISSEUR_PIN_KEY=${PIN_KEY}"
  # Lot 6 (contrat P4) : push web vers le faux service push local seulement
  echo "VAPID_PUBLIC_KEY=${VAPID_PUB}"
  echo "VAPID_PRIVATE_KEY=${VAPID_PRIV}"
  echo "VAPID_SUBJECT=mailto:notifications@e2e.eventvillage.local"
  echo "PUSH_ENDPOINT_ALLOWED_ORIGINS=http://127.0.0.1:4010"
  # Finition 2a (3) : recherche de lieu, aucun appel réel en CI (adresse injoignable)
  echo "NOMINATIM_URL=http://127.0.0.1:9"
  echo "NOMINATIM_CONTACT=essai@e2e.eventvillage.local"
  # Lot 7 (D37) : quotas de téléchargement des codes hors ligne relevés (captures en contextes neufs)
  echo "OFFLINE_CODES_PER_TICKET_HOUR=1000"
  echo "OFFLINE_CODES_PER_USER_HOUR=1000"
  # Lot 8 (contrat 15.1, précédent D37) : tout vient de 127.0.0.1 ; quotas par IP relevés pour le parcours de recette
  echo "SMS_OTP_PER_IP_HOUR=1000"
  echo "SMS_OTP_PER_IP_DAY=1000"
  echo "PARTNER_REGISTER_PER_IP_HOUR=100"
  # Lot 9 quinquies (A4) : le parcours e2e dure plus de 30 min et rouvre l'administration à intervalles longs ;
  # inactivité de l'administration portée à 240 min (borne haute de ADMIN_IDLE_TIMEOUT_MINUTES), jamais en production
  echo "ADMIN_IDLE_TIMEOUT_MINUTES=240"
} > .env.e2e
echo ".env.e2e généré : $(grep -c '=' .env.e2e) variables (URL=${API_URL}, valeurs secrètes masquées)"

sed -e "s#^NEXT_PUBLIC_SUPABASE_URL=.*#NEXT_PUBLIC_SUPABASE_URL=${API_URL}#" \
    -e "s#^NEXT_PUBLIC_SUPABASE_ANON_KEY=.*#NEXT_PUBLIC_SUPABASE_ANON_KEY=${ANON}#" \
    -e "s#^SUPABASE_SERVICE_ROLE_KEY=.*#SUPABASE_SERVICE_ROLE_KEY=${SERVICE}#" \
    -e "s#^SUPABASE_DB_URL=.*#SUPABASE_DB_URL=${DB_URL}#" \
    .env.test.example > .env.test
echo ".env.test généré : $(grep -c . .env.test) lignes (URL=${API_URL})"
