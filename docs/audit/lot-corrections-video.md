# Corrections avant la vidéo : logo B, deux défauts d'affichage, adresse .net

Branche `fix/logo-affichage-domaine`, 30 décembre 2026. Aucune migration, aucun fichier d'argent touché.
**Fusionnée dans `main` le 30 décembre 2026, avec le feu vert de Fallou.** Runs complets : 1/3 (run 1288, vert).

## À savoir d'abord

1. **L'adresse du site doit être `https://eventvillage.net`, sans `app.` devant.** Le serveur refuse de démarrer en production avec
   une adresse de plus de 27 caractères, pour que chaque SMS tienne en un seul message. `https://app.eventvillage.net` en fait 28.
2. **`eventvillage.sn` reste à quelques endroits, exprès.** Ce n'est plus une adresse montrée, sauf deux textes qui viennent de la
   base (partie 5). C'est surtout l'ancien nom des adresses techniques. Un compte supprimé devient `<id>@deleted.eventvillage.sn`, et la base cherche
   exactement ce nom avant d'effacer ses avis. Le changer sans migration laisserait des données personnelles non effacées.
3. **Des réglages sont à changer à la main** : partie 5.

## 1. Le logo B

Le filet était dessiné sur le bras gauche déjà penché. Il se penchait avec lui, devenait vertical et coupait le bras tout droit.
Il est maintenant posé droit : les deux bras sont entiers, séparés par le filet. Couleurs, proportions et tailles n'ont pas changé.

![Le logo avant et après, en grand, en favicon SVG, puis les icônes et les favicons de 48, 32 et 16 px](captures-corrections-video/logo-avant-apres.png)

| Où | Fichier |
| --- | --- |
| En-tête, connexion, recherche, écrans vides, aperçus de partage | `public/branding/bras-leves-symbole.svg` |
| Favicon | `public/favicon.ico` (16, 32, 48 px), `public/branding/event-village-mark.svg` |
| Application installée et son écran de démarrage, notifications, e-mails | `public/icon-192x192.png`, `icon-512x512.png`, `icons/icon-maskable-512.png` |
| iPhone | `public/icons/apple-touch-icon.png` |
| Partage du site | `public/images/og-image.png` (257 Ko, limite de 300 Ko) |
| Dossier du logo | `docs/design/logo/svg` et `export` |

- `public/manifest.json` cite les mêmes noms de fichiers : rien à y changer.
- Le PDF de réservation d'une salle dessine le logo lui-même : c'était déjà le dessin B. Les autres PDF n'ont pas de logo.
- `docs/design/outils/logos.mjs` refait tout et copie les fichiers dans `public/`. Avant de changer le tracé, je l'ai lancé tel quel :
  les icônes de 512 px, normale et « maskable », sortaient identiques au pixel près. Seul le tracé a donc changé.
- **Anciennes copies** : l'aperçu de partage d'un événement change d'adresse, donc il est refait. Le service worker se réinstalle et
  retélécharge le logo. Un navigateur peut garder l'ancien logo jusqu'à 24 heures, parfois plus longtemps le temps de le relire :
  **pour filmer, prendre une fenêtre privée**. WhatsApp garde aussi ses anciens aperçus un certain temps.

## 2. Le prix de la barre du bas

Le prix tient sur une ligne, de 320 à 768 px, en clair et en sombre. Sur ordinateur (1 024 px et plus), cette barre n'existe pas.

![La barre avant et après, à 320 et 390 px, en clair et en sombre](captures-corrections-video/barre-prix-avant-apres.png)

- « frais en plus » passe sous le prix : le client le lit toujours. Le mot « Billetterie » n'est plus affiché au-dessus d'un prix payant.
- Mesuré de « Dès 5 000 F CFA » à « Dès 1 500 000 F CFA », et avec « Gratuit ou dès 5 000 F CFA » : toujours une ligne.
- À 390 px, le prix et le bouton sont côte à côte jusqu'à 10 000 F CFA au moins. S'il n'y a pas la place, le bouton passe dessous.

## 3. Le bouton de la fiche d'un plat

Il écrit « Ajouter · 3 500 F CFA », avec une espace insécable de chaque côté du point.

![Le bouton avant et après, à 320 et 390 px, en clair et en sombre](captures-corrections-video/bouton-plat-avant-apres.png)

**Défaut trouvé en plus** : à 320 px, ce bouton sortait de l'écran (bord droit à 337 px pour 320). Il passe maintenant sous la quantité.

Ces captures montrent les vrais composants, avec des données inventées, dans une page de contrôle locale retirée ensuite. La CI prend
les mêmes écrans avec sa base de démonstration : `pouce-client-barre-prix` (320 à 768 px) et `l12b-fiche-plat` (390 px). Je les ai
relues après le run 1288 : prix sur une ligne, texte du bouton exact, logo B.

## 4. L'adresse eventvillage.net

Changée dans : la page « Mot de passe oublié », les campagnes de messages, l'adresse de support et l'expéditeur des e-mails par
défaut, le message de démarrage du serveur, les guides, le dossier de passation, le document légal à vérifier et les tests. Il n'y
avait aucun `eventvillage.sn` écrit dans les mentions légales, les CGU, les PDF, les métadonnées ou le manifeste. L'application n'a ni
sitemap ni fichier robots.

Les exemples de SMS des guides et des tests utilisent `https://ev.eventvillage.net`. Cette adresse fictive garde les 27 caractères
du pire cas : aucun seuil n'a baissé.

### Ce qui garde `eventvillage.sn`, et pourquoi

| Où | Pourquoi |
| --- | --- |
| `lib/auth/technical-email.ts`, `lib/notifications/channels.ts` | ancien domaine technique, défini à un seul endroit et reconnu par une règle |
| `supabase/` | migrations déjà fusionnées : interdit de les modifier (`CLAUDE.md`, § 4) |
| Tests des adresses techniques et des migrations | ils vérifient ces deux points |
| `.env.example` | vous avez demandé de ne pas toucher aux fichiers `.env*` |
| Guides, `docs/legal/a-verifier.md` | seulement là où ils décrivent ces adresses techniques ou une valeur de la base |
| Rapports, audits, inventaires et journaux de CI datés | c'est l'historique : les réécrire fausserait des preuves |

La migration de l'ancien domaine technique vers un domaine réservé (`.invalid`) sera un lot à part (décision de Fallou).

### Rien n'est envoyé aux adresses des comptes supprimés

Question de Fallou : un e-mail ou un SMS peut-il partir vers `<id>@deleted.eventvillage.sn` ? Réponse établie en lisant tous les
chemins d'envoi du code et la dernière version de chaque fonction de la base.

**E-mail : non, jamais.** Chaque chemin est fermé :

| Chemin | Ce qui l'arrête |
| --- | --- |
| Notifications, mise en file | adresse technique écartée, motif `NO_REAL_EMAIL` : `supabase/migrations/20261111000004_lot9quater_email.sql:254-256` |
| Notifications, juste avant l'envoi | même contrôle refait en base : `supabase/migrations/20270218000001_lnet_petits_restes.sql:463-466`, puis dans l'application : `lib/notifications/dispatcher.ts:358` |
| « Mot de passe oublié » | il faut une adresse vérifiée, un compte actif et une adresse non technique : `supabase/migrations/20261112000010_lot9quinquies_recuperation_email.sql:49-55` |
| Lien de vérification d'adresse | adresse technique jamais visée : `supabase/migrations/20261111000004_lot9quater_email.sql:706-713` |
| Avis à l'ancienne adresse | envoyé seulement à une adresse vérifiée et réelle : `app/api/account/email/verify/route.ts:112` |
| Supabase Auth | il ne connaît pas cette adresse : la base la remplace à chaque écriture par une adresse en `.invalid` : `supabase/migrations/20261112000012_lot9quinquies_identifiants_gotrue.sql:74` et `:90-94` |

- La suppression vide aussi l'adresse vérifiée et l'adresse en attente (`lib/admin/admin.service.ts:557-558`). La base refuse qu'une
  adresse en `eventvillage.sn` soit un jour vérifiée (`supabase/migrations/20261109000010_lot9bis_email.sql:61-64`).
- L'avis « votre compte est supprimé » part **avant** l'effacement, vers les vraies coordonnées (`lib/admin/admin.service.ts:543`).
- Il n'y a qu'une sortie d'e-mail dans l'application : `lib/email/resend-http.adapter.ts:86`.
- Test existant : `tests/parcours/email-verification.test.ts:670-684` supprime un compte, déclenche un avis de remboursement et vérifie
  qu'aucun e-mail ne part.

**SMS : jamais à ces adresses, mais un essai vers un faux numéro reste possible.** Un SMS part vers un numéro, pas vers une adresse
(`lib/sms/mtarget-http.adapter.ts:113-149`). Un compte supprimé garde un faux numéro : `000000000`, ou `000000_` et huit caractères
(`lib/admin/admin.service.ts:506` et `:568`). Or :

- certains avis partent même si le compte est fermé, par exemple « remboursement versé » (`REFUND_PAID`, politique `ALLOW` :
  `supabase/migrations/20261103000002_lot6_outbox.sql:94` ; blocage limité aux types `BLOCK` : `20270218000001_lnet_petits_restes.sql:307`) ;
- avant l'envoi, on vérifie seulement qu'il y a un numéro, pas qu'il est valable (`20270218000001_lnet_petits_restes.sql:428-430`,
  `lib/notifications/dispatcher.ts:294-295`) ;
- `000000000` devient `00221000000000`, assez long pour passer le contrôle de l'adaptateur (`lib/sms/mtarget-http.adapter.ts:53` et `:116`).

La demande peut donc arriver chez MTarget. **Personne ne reçoit ce SMS** : un numéro sénégalais commence par 7 ou 3, celui-ci n'existe
pas. Le risque est une ligne en erreur et peut-être un SMS facturé pour rien ; je n'ai pas vérifié la facturation. C'est établi par
lecture du code et calcul du numéro, pas rejoué avec une base. Le défaut existait avant ce lot et rien n'a été changé.

**Pour le lot `.invalid`** : la migration doit changer ensemble les adresses déjà en base, `deletedAccountEmail`
(`lib/auth/technical-email.ts:22`) et la fonction qui cherche ce nom exact
(`supabase/migrations/20261230000007_avis_cv_anonymisation.sql:78`). Je propose d'y ajouter le refus d'un numéro qui n'est pas valable
avant tout SMS.

## 5. À changer à la main

| Où | Réglage | Valeur |
| --- | --- | --- |
| Serveur de production | `NEXT_PUBLIC_APP_URL` (lue à la construction : reconstruire après) | `https://eventvillage.net` |
| Serveur | `SUPPORT_EMAIL` | `support@eventvillage.net` |
| Serveur | `NOTIFICATION_FROM_EMAIL` | une adresse du domaine validé chez Resend |
| Serveur, si le push est ouvert | `VAPID_SUBJECT` | `mailto:notifications@eventvillage.net` |
| `.env.example` | lignes 38 à 40, 56 et 152 | les mêmes valeurs |
| Super-administration, « Informations légales » | « Email pour les données personnelles » : vaut `donnees@eventvillage.sn`, **affiché au public** | `donnees@eventvillage.net` |
| Administration, réglages des campagnes | sites autorisés : vaut `eventvillage.sn` | `eventvillage.net` |
| Supabase, Authentication, URL Configuration | adresse du site et adresses de retour | `https://eventvillage.net` |
| Supabase, Authentication, e-mails | expéditeur, et liens des modèles | domaine `.net` |
| Resend | domaine à valider (SPF, DKIM, DMARC) | `eventvillage.net` ou un sous-domaine |
| SamirPay | adresses de retour et de notification, si elles sont déclarées chez eux | `https://eventvillage.net/…` |
| Stadia Maps | domaine autorisé pour les cartes | `eventvillage.net` |
| Tâches planifiées | adresse appelée | `https://eventvillage.net/api/cron/…` |
| Application mobile, plus tard | `server.url`, domaines autorisés | `https://eventvillage.net` |
| Boîtes e-mail | à créer si elles n'existent pas | `support@`, `donnees@` |

Je n'ai pas ouvert ces comptes : je ne sais pas ce qui y est déjà réglé. Votre `.env.local` cite déjà `.net` pour le support et
l'expéditeur. Un message d'erreur de l'écran des campagnes donne encore « eventvillage.sn » en exemple : il est écrit dans la base et
demandera une migration.

## 6. Tests

Aucun test retiré, aucun seuil baissé, aucun budget relevé.

- **Nouveau** : `tests/schema/corrections-video.test.ts` vérifie le dessin B dans chaque SVG, les fichiers servis, le texte exact du
  bouton, l'absence de `.sn` dans le code et le domaine technique attendu par la base.
- **Nouveau dans l'e2e** : prix sur une ligne à 320, 360, 390 et 768 px avec captures (`pouce-client`), texte exact du bouton (`lot12b`).
- **Modifiés** : l'adresse dans les tests qui la citent. `parrainage-lien` et `textes-techniques-9bis` refusent maintenant `.sn` **et**
  `.net` écrits en dur. `design2c-accueil` attend la nouvelle version des aperçus (v4). Trois anciennes suites créent leurs comptes en
  `@test.eventvillage.local`, comme les autres données de test.

**Résultat de la CI** : [run complet 1288](https://github.com/fallouu-mn/event-village/actions/runs/52672635493), commit `82ab4a4165`, **vert du premier coup**.

| Contrôle | Résultat |
| --- | --- |
| Types et lint | verts |
| Suites de tests | 763 réussies, aucun échec |
| Contrôle des écrans, 320 à 1 440 px | 395 réussis, 20 ignorés, aucun échec |
| Budgets JavaScript | 7 pages sur 7 dans leur budget |
| Vitesse mobile (Lighthouse) | fiche événement 99, « Mes billets » 99, seuil 90 ; tous les seuils tenus |

Après ce run, seul ce rapport a changé : la fusion n'a pas relancé la CI.

## 7. Recherche de `eventvillage.sn` dans le dépôt

Commande : `git grep -cE 'eventvillage\\*\.sn'` (nombre de lignes par fichier ; la forme échappée des expressions régulières est comprise).

Code, tests et configuration :

```
.env.example:5
lib/auth/technical-email.ts:1
lib/notifications/channels.ts:1
tests/audit/aud-01-comptes-gotrue.test.ts:2
tests/audit/aud-19-code-email-adresse-technique.test.ts:3
tests/helpers/lot9bis-invariants.ts:2
tests/helpers/lot9quater-invariants.ts:4
tests/parcours/anonymisation-debogage.test.ts:1
tests/parcours/compte-profil.test.ts:2
tests/parcours/email-regle-envoi.test.ts:1
tests/parcours/email-verification.test.ts:9
tests/parcours/inscription-numero-dabord.test.ts:2
tests/parcours/l13f1-campagnes.test.ts:1
tests/parcours/lot9bis-invariant.test.ts:8
tests/parcours/lot9quater-comptes.test.ts:4
tests/parcours/messages-detenteur-9ter.test.ts:1
tests/parcours/notif-canaux.test.ts:2
tests/parcours/notif-outbox.test.ts:2
tests/parcours/terrain-helpers.ts:1
tests/schema/corrections-video.test.ts:2
tests/schema/llegala-statique.test.ts:1
tests/schema/migration-lot13f1-rejouable.test.ts:1
```

Base de données (migrations figées) :

```
supabase/hotfix/2026-10-31-lot1a/02-hotfix.sql:1
supabase/migrations/20260904000003_fix_handle_new_user.sql:2
supabase/migrations/20260906000004_user_roles_multi_role.sql:1
supabase/migrations/20261031000002_lot1a_failles_sans_privilege.sql:1
supabase/migrations/20261103000002_lot6_outbox.sql:2
supabase/migrations/20261103000008_lot6_supervision.sql:2
supabase/migrations/20261105000002_lot7_sms.sql:1
supabase/migrations/20261109000010_lot9bis_email.sql:11
supabase/migrations/20261111000001_lot9quater_comptes.sql:8
supabase/migrations/20261111000003_lot9quater_droits.sql:3
supabase/migrations/20261111000004_lot9quater_email.sql:6
supabase/migrations/20261123000002_main414_nuit_sms_admins.sql:1
supabase/migrations/20261125000002_f4_nuit.sql:1
supabase/migrations/20261125000006_f4_evenement_proche.sql:1
supabase/migrations/20261230000001_avis_titulaires_table.sql:1
supabase/migrations/20261230000007_avis_cv_anonymisation.sql:2
supabase/migrations/20270115000001_llegala_informations.sql:1
supabase/migrations/20270212000001_l13f1_campagnes_schema.sql:1
supabase/migrations/20270212000002_l13f1_campagnes_fonctions.sql:2
supabase/migrations/20270212000003_l13f1_recopies.sql:1
supabase/migrations/20270218000001_lnet_petits_restes.sql:1
```

Documents :

```
docs/audit-avis-phase2.md:2
docs/audit-evenementiel-annexe-constats.md:1
docs/audit-evenements-rapport.md:15
docs/audit-lot11b.md:1
docs/audit-lot11c-b.md:1
docs/audit-lot12d.md:1
docs/avis-inventaire-annexe.md:133
docs/avis-inventaire.md:9
docs/avis-phase2-rapport.md:10
docs/carte-b-rapport.md:2
docs/deploiement-projet-neuf.md:2
docs/finition-4-rapport.md:22
docs/guide/02-comptes.md:3
docs/guide/03-partenaire.md:1
docs/guide/05-equipe-controle-acces.md:1
docs/guide/10-notifications.md:1
docs/guide/13-limites-quotas-securite.md:1
docs/guide/15-constats.md:1
docs/legal/a-verifier.md:2
docs/lot0-inventaire-suites.md:2
docs/lot0-rapport.md:3
docs/lot11b-rapport.md:16
docs/lot11c-a-rapport.md:5
docs/lot1a-rapport.md:2
docs/lot1c-rapport.md:3
docs/lot2-rapport.md:1
docs/lot6-logs/ci-run60-verify.log:8
docs/lot6-logs/ci-run67-verify.log:2
docs/lot6-rapport.md:3
docs/lot7-logs/ci-run72-verify.log:15
docs/lot7-logs/ci-run83-verify.log:4
docs/lot7-logs/ci-run84-verify.log:4
docs/lot7-logs/ci-run91-verify.log:4
docs/lot7-rapport.md:1
docs/lot8-logs/ci-run105-verify.log:4
docs/lot8-logs/ci-run107-verify.log:4
docs/lot8-logs/ci-run95-verify.log:12
docs/lot8-rapport.md:1
docs/lot9-logs/ci-run110-verify.log:5
docs/lot9-logs/ci-run113-verify.log:4
docs/lot9-logs/ci-run115-verify.log:4
docs/lot9-rapport.md:3
docs/lot9bis-logs/ci-run118-triage-brut.txt:5
docs/lot9bis-logs/ci-run118-triage.txt:1
docs/lot9bis-logs/ci-run118-verify.log:82
docs/lot9bis-logs/ci-run125-verify.log:12
docs/lot9bis-rapport.md:28
docs/lot9quater-rapport.md:7
docs/lot9ter-logs/ci-run128-verify.log:12
docs/lot9ter-logs/ci-run134-verify.log:12
docs/parcours-evenement-complet.md:6
docs/revue-ergonomie.md:6
```
