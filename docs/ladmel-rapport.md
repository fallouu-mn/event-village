# Lot « administrateurs par e-mail » (ladmel) — rapport

Branche `securite/admin-email`, non fusionnée (feu vert de Fallou attendu). Migration à appliquer : `20270213000001_ladmel_admin_email.sql` (une seule).

1. **SMS d'un ADMIN ou SUPERADMIN** : `app/api/auth/send-otp/route.ts` n'envoie aucun code. Si l'adresse est vérifiée, il envoie le lien de réinitialisation par e-mail (mêmes quotas que « Mot de passe oublié »). La réponse est identique à celle d'un numéro inconnu. L'écran `app/forgot-password/page.tsx` affiche « Pour un compte d'administration, la réinitialisation passe par le lien envoyé à votre adresse e-mail. ». En base, `account_recovery_open` répond ADMIN_EMAIL_ONLY et `verify-otp` renvoie 403 ADMIN_EMAIL_RESET_ONLY. Un code SMS déjà émis ne sert donc plus à rien, et les droits de récupération ouverts des administrateurs sont supprimés par la migration.
2. **Lien e-mail inchangé** : le parcours lien → nouveau mot de passe → connexion → code de l'appareil (403 tant qu'il manque, 200 ensuite) est prouvé dans `tests/parcours/ladmel-admin-email.test.ts`.
3. **ADMIN ou SUPERADMIN seulement avec une adresse vérifiée** :
   - en base : `user_roles_set` (recopie de 20261120000009, ajouts seuls) et `admin_role_change` (recopie de 20261120000003, ajouts seuls) via `private.admin_email_verified`, code EMAIL_NOT_VERIFIED ;
   - à l'écran : promotions grisées dans `components/admin/RoleChangeDialog.tsx`, plus de création directe d'un ADMIN (409 ADMIN_EMAIL_NOT_VERIFIED), premier super-administrateur refusé (`lib/admin/bootstrap-superadmin.ts`) ;
   - une rétrogradation (SUPERADMIN → ADMIN, → client) reste libre.
   - **Signalement** : mention « E-mail non vérifié » et bandeau du nombre dans Administration › Utilisateurs, plus un NOTICE à l'application de la migration. Requête en lecture seule pour la liste :
   `SELECT u.id, u.first_name, u.last_name, u.phone, array_agg(r.role::text) FROM users u JOIN user_roles r ON r.user_id = u.id WHERE r.role IN ('ADMIN','SUPERADMIN') AND u.status <> 'SUPPRIME' AND (u.email IS NULL OR u.email_verified_at IS NULL) GROUP BY u.id;`
4. **Autres rôles** : inchangés. La réinitialisation d'un client par SMS est prouvée identique (même test).

**Limite** : une écriture directe dans `user_roles` par la clé de service (scripts, tests) n'est pas contrôlée en base. Le contrôle est dans les fonctions et dans l'amorçage. Gardes : aucune entrée de registre (fonctions hors argent, ajouts seuls).

**Tests modifiés** (signalés en commentaire dans chaque fichier, aucun retiré) :
- `f3b-ecrans`, `f3d-ecrans` : création directe d'un ADMIN → refus ;
- `bootstrap-superadmin`, `cvf3d-2-codes-secours`, `cvf3d-3-role`, `cvf1c-t1-promotion`, `f3d-role`, `droits-admin-9bis` : adresse vérifiée au montage avant une promotion ;
- `f3b-droits`, `lot9quinquies-activation` : création d'un ADMIN attendue en 409, sans compte créé, et parcours repris avec un compte client ;
- captures `e2e/support/screens.ts` : `admin-creation-administrateur` (plus de choix « Administrateur », phrase du chemin permis) et `admin-droits-apres-creation` (grille ouverte après « Changer le rôle ») réécrites ; `admin-sans-email-verifie` ajoutée (mention, bandeau, promotion grisée) ;
- `notif-envoyeur`, `sms-plafond-optionnel` : lecture des signaux par paquets de 100 (« URI too long » avec beaucoup d'admins dans la base partagée).

**Runs** :
- 1063 rouge, 10 suites : rétrogradation SUPERADMIN → ADMIN refusée à tort (corrigé), ordre des refus (corrigé), anciens tests, lecture trop longue ;
- 1064 rouge, 2 suites, montage des tests seulement : `cvf1c-t1-promotion` (adresse marquée vérifiée pendant la transaction concurrente du test, attente jusqu'au délai) et `droits-admin-9bis` (l'adresse saisie à la création attend son lien dans `email_pending` : le montage fait ce que fait le lien). Les 79 autres suites sont vertes ;
- 1065 vert : les 9 suites relancées (les deux du 1064, les gardes, les tests du lot) ; ligne du manifeste pour la fusion : `'20270213000001_ladmel_admin_email.sql': '6f1b28b6db221b066888a04a63b15f39fc594b07cfa5b21464797e1ccf51c947'`.
- 1066 complet rouge, e2e seulement (tests en base, build, budgets, responsive, mesure mobile verts) : les deux captures de la création d'un administrateur cherchaient le choix retiré par le lot ; réécrites, run complet 1067.

**Correctif d'écran (09/12, branche `securite/admin-email-ecran`)** : vus sur la capture `admin-sans-email-verifie` du run 1067, deux défauts de `components/admin/RoleChangeDialog.tsx` quand aucun changement n'est possible (client sans adresse vérifiée) : bouton « Passer en client » grisé, et bandeau hors de l'écran sur mobile (le champ « Motif » prenait le focus et faisait défiler la fenêtre). La fenêtre n'affiche plus que le bandeau, les rôles grisés et un bouton « Fermer ». Tests modifiés : `tests/schema/ladmel-statique.test.ts` (« Fermer », pas de motif) et la capture `admin-sans-email-verifie` (bandeau à l'écran, ni motif ni « Passer en … »). Run complet 1070 rouge : la capture désignait deux boutons « Fermer » (la croix et celui du pied), précisée ; « Mes billets », page non touchée, mesurée à 86 sur mobile (relance par le run suivant). Run complet 1072 rouge : contrôle d'accessibilité sur mobile (zone qui défile sans élément atteignable au clavier une fois le motif retiré) ; la zone devient atteignable et nommée (`scrollRegionLabel`, déjà utilisé par le rapport de clôture). Mesure mobile revenue dans les seuils.
