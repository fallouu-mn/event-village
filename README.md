# Event Village

Plateforme sénégalaise de billetterie et de sorties : événements, billets avec QR et contrôle à la porte, salles de
fête, tables de restaurant, commandes de repas, pages publiques des prestataires. Paiement par Wave et Orange Money
(SamirPay), SMS (MTarget), e-mails (Resend).

## Pile

- Next.js 16 (construction **webpack**), React 19, TypeScript, Tailwind CSS.
- Supabase : Postgres (sécurité par ligne, fonctions SQL), Auth, Storage, pg_cron.
- Node 22 (20.9 au minimum).

## Démarrer en local

```bash
npm ci
cp .env.example .env.local      # remplir les valeurs (jamais versionnées)
npm run dev                     # next dev --webpack, http://localhost:3000
```

Tests : `npm run verify` (typecheck, lint, tests). Les tests sur base demandent un Supabase local
(`supabase start`) et `.env.test` copié depuis `.env.test.example` ; ils refusent toute base non locale.

## Mise en production : le dossier de passation

| Document | Pour qui |
|---|---|
| [docs/passation/01-deploiement-serveur.md](docs/passation/01-deploiement-serveur.md) | hébergement : architecture, construction, proxy, variables, tâches planifiées, webhook, mises à jour, sauvegardes |
| [docs/passation/02-base-de-production.md](docs/passation/02-base-de-production.md) | base Supabase : réglages, migrations, réglages métier, premier super-administrateur, gardes de mise en ligne |
| [docs/passation/03-sms.md](docs/passation/03-sms.md) | SMS : envoi actuel, interface, changement de fournisseur |
| [docs/passation/04-email-et-carte.md](docs/passation/04-email-et-carte.md) | Resend (DNS, offre) et Stadia Maps |
| [docs/passation/05-application-mobile.md](docs/passation/05-application-mobile.md) | application mobile (Capacitor) |
| [docs/passation/06-exploitation.md](docs/passation/06-exploitation.md) | support : les 10 cas courants |

Référence détaillée : `docs/deploiement-projet-neuf.md`. Historique des lots : `docs/*-rapport.md`.

## Règles du dépôt

- Une migration fusionnée ne se modifie jamais : toute correction passe par une migration nouvelle (`CLAUDE.md`,
  manifeste `tests/helpers/manifeste-migrations.ts`).
- Aucun secret dans le dépôt : `.env*` est ignoré, sauf les deux fichiers d'exemple.
