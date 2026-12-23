# Contre-vérification — lot « Droits admin A »

Date : 23/12/2026. Branche `securite/droits-admin-a`, **commit vérifié `8f8d17838f`**, comparé à `main` (`06b7905440`).

**Verdict : fusionnable après corrections** (4 points importants, aucun bloquant).

## Ce que couvre cette vérification

- Vérification **par lecture** du code, des migrations et des tests. Je n'ai lancé aucun run, aucun test et n'ai interrogé aucune
  base. Les runs 1261 à 1265 sont ceux du rapport du lot ; je ne les ai pas revérifiés.
- Le fichier `prompt-droits-admin-lot-a.md` est introuvable sur le poste. Les décisions Q1 à Q10 viennent du rapport du lot.
- **La branche a changé pendant ma vérification.** 21 fichiers modifiés ou nouveaux ne sont pas encore commités : ils appliquent
  deux décisions du 23/12 (écart de caisse d'un partenaire suspendu, export au journal). Mon verdict ne les couvre pas ;
  première lecture au § « Changements en cours ». Les numéros de ligne ci-dessous sont ceux du commit `8f8d17838f`.

## Bloquants

Aucun. Je n'ai trouvé ni double débit, ni remboursement bloqué, ni retrait sans issue, ni écriture de l'administration restée
ouverte dans l'espace partenaire.

## Importants (à corriger avant la fusion)

### I-1. C7 — un partenaire supprimé reste en vente, et l'argent arrive sur un compte fermé

**Preuve**
- La suppression (`lib/admin/admin.service.ts:375-650`) modifie le compte, ses droits et ses données personnelles. Elle ne touche
  ni la fiche (`partners.status`), ni les salles, ni les établissements.
- Le contrôle d'avant suppression (`20270310000004_ldroa_comptes.sql:79-103`) regarde les réservations **déjà prises**, pas ce qui
  est encore en vente.
- La vente ne regarde que la fiche et le lieu, jamais le compte : salle `20261126000004_l10b_cv_correctifs.sql:157` (`hall_quote`) ;
  table `20261129000002_l11b_fermetures_disponibilites.sql:334-335` (`venue_is_public`) ; commande
  `20261130000004_l12a_devis_commande.sql:250` et paiement `20261130000005_l12a_paiement.sql:44`.

**Scénario.** Un partenaire a une salle validée, sans réservation en cours et avec un solde nul. Un super-administrateur supprime
son compte : tout est accepté. Le lendemain, un client réserve cette salle et paie l'acompte. Personne n'est prévenu, personne
n'ouvre la salle, et l'argent est crédité à un compte banni que plus personne ne peut ouvrir. C'est ce que C7 devait empêcher.

**Ce qui limite le risque.** Seul un super-administrateur peut le faire, et aucun écran ne le propose. Le défaut existait avant le
lot et touche aussi la suppression par le titulaire. En attendant : suspendre la fiche avant de supprimer le compte.

**Correction.** Dans `admin_account_deletion_check` : refuser tant que la fiche est `VALIDE` avec un lieu actif, ou passer la fiche
en `SUSPENDU` dans la même opération. Faire de même pour la suppression par le titulaire. Ajouter un test : salle validée, compte
supprimé, `hall_quote` refuse ; pareil pour une table et une commande.

### I-2. M6 — les équipes de tous les partenaires se lisent sans trace

**Preuve**
- `app/api/partner/team/all/route.ts:146-152` : avec `events.read`, un admin passe, et `partnerId` reste vide. Aucun filtre n'est
  donc posé, et les noms, prénoms et téléphones sortent (ligne 222).
- `app/api/partner/team/[eventId]/route.ts:30` et `:65` : même lecture pour un événement.
- `logAdminConsultation` n'est appelé que dans `team/route.ts:96`, `events/[id]/invitations/route.ts:34` et
  `lib/events/pilotage.service.ts:164`.

**Scénario.** Un admin `events.read` appelle `GET /api/partner/team/all` : une seule requête lui donne les contrôleurs de tous les
partenaires, avec leurs numéros. Le journal ne contient rien.

**Correction.** Exiger un `partnerId` de l'administration (400 sinon, comme le `DELETE` de la même route), puis journaliser dans les
deux routes. Ajouter les deux routes au test de M6.

### I-3. Des avis au partenaire ne nomment pas l'administration

La règle demande un message « qui nomme l'administration ». Dans `lib/notifications/catalog.ts` :

| Avis | Ligne | Ce que lit le partenaire |
|---|---|---|
| Événement réactivé (**texte écrit par ce lot**) | 1343 | « … est de nouveau en ligne. Motif : … » (cloche et SMS) |
| Commande close après une absence (**modifié par ce lot**) | 2628 | la décision et la somme reprise, sans dire qui a décidé |
| Événement suspendu, SMS seulement | 1336 | « … suspendu. Motif : … » |
| Événement non validé | 1327 | « … n'est pas validé. Motif : … » |
| Compte partenaire suspendu | 1507 | « Votre compte partenaire est suspendu. Motif : … » |
| Salle, établissement, mise en avant | 1821, 2075, 2098 | « … est suspendue », « … est refusée » |

**Scénario.** L'administration réactive l'événement d'une organisatrice. Elle reçoit un motif sans savoir qui l'a écrit, ni à qui
répondre.

**Correction.** Au minimum les deux premiers et le SMS de suspension : « L'administration a remis en ligne … ». Garder les SMS sur
un seul segment. Ajouter un test qui parcourt toutes les décisions de l'administration et exige « administration » ou « Event
Village » sur chaque canal ; le test actuel (`ldroa-statique.test.ts`) ne vise que quatre types.

### I-4. Entre les migrations et le nouveau code, des avis se perdent et un compte reste à moitié créé

Le § 8 du rapport liste les gestes refusés pendant cette période. Il en manque deux.

**Avis perdus.** La base mettra en file `REVIEW_HIDDEN_BY_ADMIN`, `PARTICIPANTS_EXPORTED_BY_ADMIN` et
`WITHDRAWAL_DECIDED_BY_ADMIN`, que le code de `main` ne connaît pas. L'envoi les classe en échec définitif
(`lib/notifications/dispatcher.ts:214` et `templateFailure`), sans nouvel essai. *Scénario* : un admin masque un avis pendant cette
période ; l'avis disparaît, le partenaire n'en saura jamais rien.

**Compte incomplet.** Sur `main`, « Nouveau compte → Contrôleur » crée d'abord le compte de connexion, puis demande le rôle
(`app/api/admin/users/route.ts:246-249`). La base le refusera (`20270310000001_ldroa_droits.sql:174`). *Scénario* : l'admin voit une
erreur 500 ; le compte existe, sans rôle ni SMS d'activation, et le numéro est pris. Un nouvel essai répond « déjà utilisé ».

**Correction.** Pas de code. Compléter le § 8 : appliquer les migrations juste avant la mise en ligne, et d'ici là ne pas créer de
contrôleur, ne pas masquer d'avis, ne pas exporter de contacts et ne pas constater un retrait non versé. Ajouter une requête de
contrôle des avis en `TEMPLATE_ERROR`.

## Mineurs

1. **Un admin qui est aussi client reçoit une erreur 500.** Il demande le remboursement de son propre billet, après un report.
   `ticket_refund_request` le traite comme un administrateur avant de voir qu'il est le porteur
   (`20270310000003_ldroa_argent.sql:406`), et la route ne connaît pas `REFUND_MOTIVE_REQUIRED`
   (`app/api/tickets/[id]/refund/route.ts:74`). *Correction* : dire à la base que la demande vient du porteur, ou traiter ce refus.
2. **Une faute du partenaire est supposée par défaut.** `partnerFault` absent vaut « vrai » dans la route
   (`app/api/admin/orders/[id]/cancel/route.ts:30`) et en base (`…003:795`). L'écran oblige à choisir, un appel direct non.
   *Correction* : refuser si la réponse manque, comme pour le payeur (Q4).
3. **C5 pas fermé en base pour les commandes.** `order_cancel` (`20261130000006_l12a_etapes.sql:252`) accepte encore `events.write`
   pour une commande non payée. Je n'ai pas trouvé de route qui y mène : la route admin exige `refunds.manage`. *Correction* :
   retirer cette branche, comme pour les salles et les tables.
4. **Suspendre la campagne d'un partenaire ne le prévient pas.** `campaign_control` (`20270212000002_l13f1_campagnes_fonctions.sql:878`)
   note le motif au journal, mais n'envoie rien. Antérieur au lot et absent de l'audit ; contraire à la règle. À faire ici ou au lot B.
5. **Suppression bloquée sans explication utile.** Un brouillon à venir bloque (`…004:81-82`), mais l'administration ne peut ni
   l'annuler ni le supprimer. *Correction* : ne pas compter les brouillons, ou dire que seul le partenaire peut le retirer.
6. **Espèces à rendre non contrôlées avant suppression.** Des remboursements en espèces encore dus par l'organisatrice ne bloquent
   pas. *Correction* : ajouter ce contrôle.
7. **Une raison fausse dans l'inventaire.** `tests/helpers/routes-ecriture.ts:37` dit « mot de passe obligatoire » pour annuler un
   événement. Ni la route ni `event_cancel` ne le demandent. *Correction* : corriger le texte, ou exiger le mot de passe.
8. **Hors périmètre, non annoncé.** `components/events/EventCancelDialog.tsx` change une dizaine de classes de couleur sans lien
   avec les droits. Probablement utile, mais à dire au rapport.
9. **Commentaire périmé** dans `table_reservation_cancel` (`…003`) : il cite encore « la modération des services ».

## Les 7 points demandés

### 1. Écarts, aux trois niveaux

| Écart | Résultat |
|---|---|
| C2 écart de caisse | Conforme au commit vérifié : écran, garde et base (`ADMIN_CANNOT_VALIDATE`, `…002:56`) |
| C3 retraits | Conforme : super-admin, mot de passe revérifié en base (`…003:132`), motif envoyé |
| C4 rôles | Conforme : les deux routes et `user_roles_set` refusent. Un compte admin et partenaire à la fois est impossible en base (`20270220000001_l13g1_roles.sql:143-180`) |
| C5 services | Conforme pour les salles et les tables ; voir mineur 3 |
| C6 billets et justificatifs | Conforme : droit, motif, journal écrit avant le document |
| C7 suppression | **Incomplet** : I-1 |
| C8 payeur et espèces | Conforme ; voir mineur 2 |
| I1 publier, terminer | Conforme : les deux passages n'existent plus en base |
| I2 supervision | Conforme : bandeau, pages d'action masquées, garde du serveur |
| M1 à M5, M7, M8 | Conformes |
| M6 consultations | **Incomplet** : I-2 |

### 2. Argent

- J'ai comparé par script chaque fonction redéfinie à sa version précédente. Dans les fonctions d'argent, toutes les lignes perdues
  sont au registre. Montants, ordre des écritures, verrous et clés contre les doublons sont inchangés.
- Un retrait bloqué garde son issue (le super-administrateur). L'annulation d'un événement rembourse toujours sans demander la
  nouvelle raison. Aucun payeur n'est choisi par défaut.

### 3. Migrations

- Elles s'enchaînent dans l'ordre et leurs numéros dépassent le plus grand du manifeste (`20270303000002`). Aucune signature ne
  change, aucune règle d'accès aux lignes (RLS) n'est touchée, les fonctions nouvelles sont réservées à `service_role` ou privées.
- Données supprimées : deux droits sans effet (recopiés au journal avant) et deux passages de statut. Une nouvelle migration peut
  les remettre.
- Le script de vérification est complet (32 contrôles). Fenêtre avec le code de `main` : I-4.

### 4. Tests

- **Aucun fichier de test retiré.** Le nombre de tests ne baisse dans aucun fichier modifié. Dans les sept fichiers que j'ai relus
  en détail, l'ancien « autorisé » est devenu un refus vérifié, avec l'état inchangé en base.
- **L'inventaire automatique échoue bien sur une route non listée.** `ldroa-inventaire-ecritures.test.ts` lit les `route.ts` sur le
  disque, puis la ligne 119 exige que la liste des routes absentes de l'inventaire soit vide. La ligne 121 fait l'inverse pour une
  ligne périmée. Le test appelle ensuite chaque route avec un ADMIN muni de tous les droits et un SUPERADMIN.
- **Ses limites.** Les routes « propre compte » sont appelées avec un identifiant au hasard, et seule l'absence d'erreur 500 est
  exigée : un passage admin resté ouvert n'y serait pas vu. Une lecture (`GET`) qui écrirait n'est pas inventoriée.
- **Cas importants sans test** : lieu réservable après suppression (I-1) ; `team/all` et `team/[eventId]` au journal (I-2) ;
  administration nommée dans chaque avis (I-3) ; porteur qui est aussi admin (mineur 1) ; `partnerFault` absent (mineur 2).

### 5. Messages au partenaire

Retraits, remboursements, annulations, espèces rendues, avis masqués et exports de contacts : le message part et nomme
l'administration ou Event Village. Manques : I-3 et mineur 4.

### 6. Les trois points à confirmer

1. **Écart de caisse d'un partenaire suspendu.** Aucun argent n'est bloqué : attendre était acceptable. La décision du 23/12
   (super-administrateur seul, motif, mot de passe, partenaire prévenu) est meilleure, car elle donne une issue.
2. **« Clore » un événement suspendu : à garder.** La fin de l'événement doit être passée, le motif est envoyé, et un événement
   suspendu n'a pas d'autre sortie. Ce n'est pas un moyen détourné de « terminer » avant l'heure.
3. **Export sans contacts : à garder**, avec la ligne au journal décidée le 23/12.

### 7. Périmètre

C1 (règles `is_admin()`) et I3 (`event_controller_set_cash`, contrôle des entrées, caisse) ne sont pas touchés. Seul écart non
annoncé : le mineur 8.

## Changements en cours, non commités (première lecture)

- **Écart d'un partenaire suspendu.** La base vérifie elle-même le super-administrateur, la suspension, le motif et le mot de passe,
  écrit le journal et prévient le partenaire. Un nouveau test couvre les refus et le succès. Je n'ai rien vu de faux.
- **Export au journal.** Écrit dans la même opération que l'export, pour l'administration seulement. Rien vu de faux.
- **À ne pas oublier** : mettre à jour le rapport du lot (§ 7, points 1 et 3, et le nombre de contrôles du § 8), puis relancer les
  suites touchées, car le dernier run complet ne couvre pas ce code.
