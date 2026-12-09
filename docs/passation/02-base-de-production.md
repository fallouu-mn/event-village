# 02 — Préparer la base de production (Supabase)

Pour l'équipe qui crée le projet Supabase du client. Détail : `docs/deploiement-projet-neuf.md` (§ entre parenthèses).

## 1. Projet Supabase du client

- [ ] Projet créé **dans le compte du client**, région **Union européenne, Irlande (`eu-west-1`)** (§ 2). Jamais hors de
      l'Union européenne : la politique de confidentialité publiée l'annonce.
- [ ] Offre **Pro** au moins (sauvegardes quotidiennes, pas de mise en pause) ; activer la restauration à un instant
      donné (PITR) si le budget le permet.
- [ ] Mot de passe de la base généré et rangé dans le gestionnaire de secrets du client.
- [ ] **Settings > API > Exposed schemas** : `public` et `graphql_public` seulement.
- [ ] Ne créer **aucune** table, fonction ni politique à la main : tout passe par les migrations.

## 2. Réglages d'authentification (tableau de bord)

- [ ] **Sign In / Providers > User Signups** : « Allow new users to sign up » **décoché** (les comptes sont créés par
      l'application). Contrôle : un `POST /auth/v1/signup` avec la clé `anon` répond `signup_disabled` (§ 2).
- [ ] Fournisseur e-mail : activé ; « Secure password change » : activé ; longueur minimale du mot de passe : **10**.
- [ ] Fournisseur téléphone : **désactivé** (les SMS partent de l'application par MTarget, document 03).
- [ ] SMTP de Supabase : **rien à configurer** (les e-mails partent de l'application par Resend, document 04).
- [ ] **URL Configuration** : « Site URL » = `NEXT_PUBLIC_APP_URL` ; ajouter la même adresse aux « Redirect URLs ».
- [ ] Sessions : durée du jeton d'accès **600 secondes**, rotation des jetons de rafraîchissement **activée**
      (intervalle de réutilisation 10 s). Ce sont les valeurs de `supabase/config.toml`.
- [ ] Limites de débit : garder celles de Supabase par défaut.

## 3. Migrations (toutes, dans l'ordre)

Le dépôt contient **323 migrations** : les 322 de `tests/helpers/manifeste-migrations.ts` puis
`20270218000001_lnet_petits_restes.sql`, qui y entre à la fusion de ce lot. `db push` les applique dans l'ordre des noms,
qui est celui du manifeste (de `0001_initial_schema.sql` à la plus récente). **CLI Supabase 3.4.0**, procédure du
§ 3 septies, depuis un dossier à jour sur `main` :

```bash
npx -y supabase@3.4.0 config validate                       # "valid": true, sinon s'arrêter
npx -y supabase@3.4.0 link --project-ref <ref-du-projet>
npx -y supabase@3.4.0 migration list --remote                # projet neuf : colonne « Remote » vide
npx -y supabase@3.4.0 db push --remote --dry-run             # D'ABORD : relire la liste, toutes les migrations, rien d'autre
npx -y supabase@3.4.0 db push --remote                       # confirmer seulement après relecture
npx -y supabase@3.4.0 migration list --remote                # chaque ligne a désormais sa colonne « Remote »
```

- [ ] **Sans `--remote`, le CLI 3.x vise la base LOCALE** : ne jamais l'oublier.
- [ ] Ne jamais retoucher `supabase/config.toml`, ni jouer `supabase/seed.sql`, `npm run seed:test` ou `seed:dev` sur
      ce projet (comptes de test au mot de passe connu).
- [ ] Les compartiments de stockage sont créés par les migrations. Vérifier dans **Storage** :

| Compartiment | Accès | Taille maximale | Contenu |
|---|---|---|---|
| `partner_documents` | privé | 10 Mo | pièces d'inscription des partenaires, justificatifs |
| `public-images` | public | 5 Mo | affiches, photos des lieux, des plats, des pages publiques |
| `avatars` | public | 2 Mo (webp) | photos de profil |

- [ ] Exécuter `supabase/hotfix/2026-10-31-lot1a/03-verification.sql` dans l'éditeur SQL : **20 lignes, toutes `OK`
      (20/20)**. Une ligne `KO` : s'arrêter et la corriger avant tout.
- [ ] Planifier les tâches (document 01, § 6) : `supabase/ops/schedule-crons.sql` après les secrets Vault.

## 4. Réglages à remplir avant l'ouverture

Tous dans l'administration, par le super-administrateur (chaque changement demande un motif et reste dans l'historique).

- [ ] **Informations légales** (Administration > Informations légales) : raison sociale, adresse du siège, e-mail,
      téléphone, RCCM ou NINEA ; forme, capital, représentant légal, directeur de la publication ; hébergeur de
      l'application, son adresse, son téléphone, son pays ; région de la base (« Irlande »). Un champ vide s'affiche
      « [à compléter] » sur les pages légales.
- [ ] Case **« Textes validés par le juriste »** : la cocher seulement après la relecture de
      `docs/legal/changements-apres-relecture.md` par le juriste.
- [ ] **Prix et offres** : formules d'abonnement des partenaires (Administration > Abonnements), tarifs de la mise en
      avant (Administration > Mise en avant).
- [ ] **Frais** (Administration > Réglages de la plateforme) : frais de service (5 % par défaut), frais SamirPay par
      opérateur (1,5 %), frais et seuil de retrait (1 %, 5 000 F CFA), délai de mise à disposition des fonds (48 h),
      prix minimum d'un billet payant (100 F CFA), barèmes du parrainage (§ 6 ter, 4 bis à 4 quinquies).
- [ ] **Interrupteurs** (Réglages > Fonctionnalités) : salles, tables, commandes — **tous fermés par défaut** ; n'ouvrir
      que les services prêts.
- [ ] Notifications : heures des rappels, plage de nuit sans SMS facultatif (22 h – 8 h), plafond quotidien des SMS
      facultatifs (700) : à confirmer avec le client.

## 5. Premier super-administrateur

L'**adresse e-mail vérifiée est obligatoire** : le script refuse un compte qui n'en a pas.

1. [ ] La personne désignée crée son compte par l'inscription normale du site (téléphone réel et e-mail réel), vérifie
       son téléphone, puis **ajoute et vérifie son e-mail** depuis son profil (lien reçu par e-mail : Resend doit marcher,
       document 04).
2. [ ] Sur un poste de confiance, avec les variables du projet de production chargées :

   ```bash
   npx tsx scripts/bootstrap-superadmin.ts --email <adresse vérifiée> --operator "Prénom Nom de l'opérateur"
   ```

   Il refuse si un super-administrateur existe déjà (`--allow-existing` pour en ajouter un second, sciemment), et
   journalise l'opération (`SUPERADMIN_BOOTSTRAP`).
3. [ ] La personne se reconnecte et ouvre `/admin`. Les autres administrateurs sont ajoutés depuis Administration >
       Utilisateurs (par e-mail, avec leurs permissions).
4. [ ] `03-verification.sql` reste à 20/20.

## 6. Gardes de mise en ligne

Depuis un poste qui a le `.env.local` de production :

- [ ] `npm run verif:mise-en-ligne` → code **0** « Mise en ligne permise ». Code **1** « MISE EN LIGNE REFUSÉE » tant
      que l'identité de l'exploitant (raison sociale, adresse, e-mail, téléphone, RCCM ou NINEA) ou la case du juriste
      manquent : **ne pas ouvrir le site** (§ 9 bis). Le même contrôle s'affiche en tête de la page Informations légales.
- [ ] `npm run verif:conservation` → code **0** « Purges planifiées » (tâche `retention` planifiée, § 7.2 bis).
- [ ] Recette du § 9 : un achat réel de faible montant (Wave puis Orange Money), SMS et e-mail reçus, billet scanné.
