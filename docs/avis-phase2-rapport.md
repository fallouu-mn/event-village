# Lot « Avis » — phase 2 : avis manquants ajoutés, noms et mots techniques corrigés

**Fusionné dans main (e916d008c), run complet de main 852 vert en deux tentatives : 1re tentative tout vert sauf mesure faussée (machine trop rapide) ; 2e tentative mesure valide 94 / 94 / 90, une capture rouge sur l'erreur d'hydratation React 418 connue (fiche-en-cours, mobile, clair), sans lien avec le lot, corrigée par la montée en Next 16.**

Branche `avis/phase2`, partie de `main` à `f7bf7ad94` (lot 12b fusionné), le 27/11/2026. **Pas de fusion, aucune migration
appliquée.** Inventaire de départ : `docs/avis-inventaire.md` et son annexe (branche `etat/avis`, `3fa45cce4`), repris dans la
branche. Règle du 27/11 : on n'enlève aucun avis, on ajoute ce qui manque. Chaque écart a été revérifié dans le code avant
d'être corrigé (constat cité en tête de chaque migration).

**État au 28/11/2026 : terminé, non fusionné.** Run complet unique **799** (`d1696243d`, main `f7bf7ad94` inclus) :
652 suites sur 653, e2e, budgets et mesure mobile verts, responsive 0 défaut bloquant ; les deux rouges (références de lignes
de `docs/recette-billetterie.md` décalées par les commentaires ajoutés aux tests ; spec `carte-b3` sombre intermittent, hors
du lot) sont rejoués verts au **run 804** (`15f043bc7` : matrice 1/1, responsive 249 specs). Six migrations, aucune
appliquée. Onze types nouveaux, 25 types avec un canal de plus, aucun avis enlevé.

**Correctifs après contre-vérification (28/11/2026) : terminés, non fusionnés.** Main (`cda1ff47a`, lot 12d) fusionné dans la
branche ; run complet **842** (`3a6ec59a0`) entièrement vert : 664/664 suites, e2e, responsive 0 défaut, mesure mobile
valide (95/95/91). Sept migrations (`20261230000001` à `20261230000007`), aucune appliquée (section 7). Pas de fusion.

---

## À lire en premier

### Migrations (7, toutes après `20261226000003`, sans BEGIN ni COMMIT, rejouables)

| Fichier | Sous-lot | Contenu |
|---|---|---|
| `20261230000001_avis_titulaires_table.sql` | 2b | titulaires de table sans billet (A1) ; plafond du report inchangé, bascules suspension et reprise bornées entre elles (correctif T1) |
| `20261230000002_avis_nouveaux_simples.sql` | 2c | 5 types ; déclencheurs nouveaux (retrait demandé, dossier complété, caisse validée, poste changé) |
| `20261230000003_avis_canaux.sql` | 2a | canaux ajoutés au registre ; suspension indispensable ; recopie d'`account_phone_finalize` |
| `20261230000004_avis_admins.sql` | 2d | SMS regroupé « argent à vérifier » ; produits dans le SMS des validations ; notifications des alertes |
| `20261230000005_avis_parrainage_paiement.sql` | 2f, 2g, D8 | parrainage, paiement non abouti, avis avant l'anonymisation (types) |
| `20261230000006_avis_mots.sql` | 2h | message de la garde de simulation (M17) |
| `20261230000007_avis_cv_anonymisation.sql` | correctif T4 | boîte d'envoi d'un compte anonymisé : numéro et adresse retirés, lignes en attente annulées |

### Recopies (13 fonctions, chacune UNE fois, depuis sa dernière définition, ajouts seuls)

Test : `tests/schema/migration-avis2-rejouable.test.ts` (fichier et lignes cités, chaque ligne de la dernière définition
retrouvée dans la recopie, une seule ligne remplacée déclarée, droits).

| Fonction | Dernière définition recopiée | Pourquoi une recopie |
|---|---|---|
| `event_notice_recipient_count` | `20261119000006_f2b_cadence_avis.sql:30-61` | compter les titulaires sans billet (aperçu « Prévenir ») |
| `event_change_notify` | `20261121000006_cvf2b_plafond_heure_glissante.sql:17-325` | titulaires sans billet (le plafond du report reste celui d'avant le lot : correctif T1) |
| `notif_event_status_changed` | `20261109000009_lot9bis_messages.sql:106-374` | suspension, reprise, clôture aux titulaires ; bascules répétées bornées (jamais la clôture ni la première suspension) |
| `notification_outbox_claim` | `20261125000006_f4_evenement_proche.sql:46-457` | ne plus sauter (NO_VALID_TICKET) le report adressé au titulaire d'une table active |
| `account_phone_finalize` | `20261120000006_f3d_cv_numero_profil.sql:8-135` | seul émetteur qui impose ses canaux (B2 : cloche et notification) |
| `notif_enqueue_grouped` | `20261125000003_f4_ventes.sql:37-92` | B14 : la notification des ventes reportée la nuit ne retient plus la série ni l'échéance de la cloche suivante ; une seule en attente par série (défaut trouvé par les runs 791 et 795, de nuit) |
| `notif_admin_review_sms` | `20261126000004_l10b_cv_correctifs.sql:317-421` | sorte PRODUCT_REVIEW comptée (B8) |
| `private.order_product_review_notify` | `20261224000001_l12c_verification.sql:441-467` | produit dans le SMS regroupé (B8) |
| `private.order_review_batch_done` | `20261224000005_l12c_cv_correctifs.sql:54-75` | lot de produits dans le SMS regroupé (B8) |
| `private.order_refund_blocked_notify` | `20261224000005_l12c_cv_correctifs.sql:469-503` | SMS fondu dans « argent à vérifier » (B9) |
| `notification_daily_checks` | `20261125000003_f4_ventes.sql:382-564` | commissions de la veille et disponibles, à 9 h (D2) |
| `cashouts_simulation_guard` | `20261106000002_lot8_essai.sql:110-127` | une phrase au lieu de « SIMULATION_MISMATCH » (M17) ; **seule ligne remplacée** |
| `notification_outbox_guard` | `20261103000002_lot6_outbox.sql:233-260` | correctif T4 : vider (jamais remplacer) le numéro et l'adresse d'une ligne terminée, sous la GUC `notif.anonymize` posée par la seule fonction d'anonymisation |

Déclencheurs nouveaux plutôt que recopies (consigne) : retrait demandé et SMS annulé si versé, dossier complété, caisse
validée, poste changé, argent à vérifier (sur la boîte d'envoi : aucune fonction d'argent recopiée, `notif_cashouts_notify`
garde ses 9 définitions), filleul inscrit, paiement non abouti. Jamais recopiées : `order_courier_action`,
`order_courier_remove` (12d), `notif_cashouts_notify`, `notif_enqueue`, `notif_event_soon`, `withdrawal_request`,
`finance_setting_set` (contrôle du test). Droits : 16 fonctions nouvelles : 15 dans `private`, fermées à tous les rôles de
l'API, et `public.notification_outbox_anonymize` (correctif T4), au seul rôle de service ; fonctions publiques recopiées :
droits inchangés (rôle de service seulement). `03-verification.sql` : **20 points sur 20 OK** (run complet 799, suite `hotfix-scripts`).

### Tests existants modifiés (avant → après), aucun affaibli

Aucune assertion de `tests/audit/` ni de `tests/audit-auth/` n'a été changée.

| Suite | Avant | Après | Raison |
|---|---|---|---|
| `notif-modeles` | tables G2 et textes exacts du 26/11 | + 11 types nouveaux ; canaux ajoutés à 25 types ; `EVENT_SUSPENDED_HOLDER` indispensable ; textes exacts des SMS nouveaux ; variantes de pire cas (paiement non abouti, argent à vérifier, produits) ; « Fatou S. », « Aminata F. » | règle du 27/11, D3 |
| `notif-outbox` | table G2 | mêmes ajouts | idem |
| `email-regle-envoi` | G.49 : 5 exclusions ; suspension coupée par EVENT_UPDATES/EMAIL | + 8 exclusions (petites étapes, SMS regroupé, paiement non abouti sans email D1 ; chiffre corrigé après la contre-vérification, observation 6) ; G.50 : exception `NEW_ORDER` (notification sans email toutes les 15 min) ; même contrôle de préférence sur la **reprise**, et la suspension part malgré la préférence coupée | D1, D5, B13, B14 |
| `notif-preferences` | « Suspension et reprise d'un événement » ; « Notifications push » | « Reprise d'un événement » ; « Notifications du téléphone » ; + « Suspension d'un événement » aux indispensables | B13, M3 |
| `notif-abonnement` | PAYMENT_SUCCESS : EMAIL, IN_APP, PUSH | + SMS ; **ajout** : un seul SMS par abonnement | B5 |
| `l12c-cv-correctifs` (P6) | ligne SMS ADMIN_ORDER_REFUND_BLOCKED présente | inchangé ; **ajout** : ligne sautée GROUPED_ADMIN_SMS, un SMS regroupé en attente qui la compte | B9 |
| `f4-textes`, `notif-pros` | « caisse de Fatou Sow », « Ibrahima Controleur » | « Fatou S. », « Ibrahima C. » | C1, D3 |
| `notif-admin` | canal « Notification push » | « Notification du téléphone » | M16 |
| `messages-sms-9bis` | « Push accepté par le service, SMS non envoyé (affichage non garanti) » | « Notification du téléphone acceptée par le service, … » | M16 |
| `legacy-exports-partenaire` | canal `EN_LIGNE`, statut `VALIDE` | « En ligne », « Valable » | M2 |
| `essai-simule` | message `SIMULATION_MISMATCH` | « L'envoi ne correspond pas au mode du paiement : … » (code EV403 inchangé) | M17 |
| `f5-liens-avis` | 32 raisons « sans objet » | + 3 (dossier complété, caisse validée, poste changé : pages du compte et du scanner) | 2c |
| `design1b-mots` | blocs a à d | **+ bloc e** (extension § 4.4, aucun bloc retiré) | 2h |
| `l12c-cv-correctifs` (2 tests), `l12c-catalogue`, `l12c-statique` (S6) | avis des produits à vérifier : cloche, email | cloche, email, notification | B8 |
| `notif-admins` (4 tests), `notif-envoyeur` (4), `messages-admin-9ter` (3), `sms-anti-abus`, `sms-plafond-optionnel` (2), `sms-veille` (3), `notif-outbox` (test 8) | alertes d'administration : cloche, email (2 lignes) | cloche, email, notification (3 lignes) ; plafonds de SMS : jamais de SMS (vérifié) | B9, B10, B11 |
| `lot9quinquies-connexion` | 10e échec : SMS, email ; « aucun avis de plus » = 2 lignes | SMS, email, cloche, notification ; « aucun avis de plus » = même nombre qu'après le 10e échec | B4 |
| `notif-transferts`, `confirmation-achat` (2 tests) | billet reçu : cloche, notification, email ; « aucun SMS au destinataire » | + SMS ; exactement un SMS au destinataire, texte « … est dans vos billets, avec un nouveau numéro. » | B1 |
| `notif-pros` (ventes groupées) | une cloche pour les deux paiements | une cloche et une notification pour les deux paiements | B14 |
| `docs/recette-billetterie.md` | 11 références `fichier:ligne` | recalées sur les mêmes lignes de test (décalées par les commentaires ajoutés) | run 799 |
| **`tests/audit/cvavis2-1-trous.test.ts` (T2, lignes 111 à 114, accord du 28/11)** | envoyeur à l'échéance de l'avis plus 1 min ; `smsRow.status === 'SENT'` (« l'avis est parti à 10 minutes ») | envoyeur 11 minutes après l'échec ; **ajout** : échéance du SMS au plus tôt 2 h après la création du paiement ; `smsRow.status === 'PENDING'` (« l'avis n'est pas parti à 10 minutes ») ; **ajout** après le succès tardif : toutes les lignes PAYMENT_NOT_COMPLETED annulées ; ligne 127 (aucun SMS « paiement non abouti ») **inchangée** | correctif T2 |
| `avis2-parrainage-paiement` (2g) | dû 9 à 11 minutes après la mise en file ; SMS « … pour <titre>. Rien n'a été débité. Réessayez : …/tickets » | dû au plus tôt 2 h après la création du paiement, jamais moins de 10 minutes après l'échec ; texte exact « paiement non abouti, rien n'a été débité. Réessayez : …/events/<id> » (lien de la cloche) | T2, observation 4 |
| `avis2-parrainage-paiement` (2f) | commission seule rendue disponible | + écritures du parrain au grand livre rendues disponibles (remises à la fin) : le montant annoncé est borné par le retirable | T3 |
| `notif-modeles` (textes exacts) | SMS des billets « … pour Gala de la Teranga. … : …/tickets » | « … paiement non abouti, rien n'a été débité. Réessayez : …/events/<id> » | observation 4 |
| `avis2-sms-pire-cas` | 21 SMS | **+ 1** : validations à trois rubriques (« A, B et C », 153 caractères) | observation 3 |
| `migration-avis2-rejouable` | 6 migrations, 12 recopies, 15 fonctions nouvelles | 7 migrations, 13 recopies (+ `notification_outbox_guard`), 16 fonctions nouvelles (+ `notification_outbox_anonymize`) | T4 |
| `design1b-mots` (bloc e) | littéraux directs ; `RAISE … MESSAGE =` et clé `'message'` ; `set…(err.message)` | **+** ternaires, `??`, `||`, `+`, constantes du même fichier, `new Response(…)`, `{ error }` ; **+** `RAISE EXCEPTION '…'`, clé `'error'` (une phrase ; un code seul reste le code machine de la route) ; **+** identifiant en snake_case dans une phrase ; **+** `set…((err as Error).message)`, `set…(err?.message …)` ; **+** 61 exceptions SQL justifiées | T7 |
| `essai-reel-demarrage` (lot 9 bis, I3 ; préparation seule, aucune assertion) | tunnel : `NEXT_PUBLIC_APP_URL` = `https://essai.trycloudflare.com` seule | **+** `EV_DEV_TUNNEL_URL` à la même adresse, comme le demandent la procédure (`docs/essai-local.md`, section 9) et le refus du démarrage en réel ; sans elle, la garde de la longueur refuse désormais le démarrage en production (rouge au run complet 837) | T5 |

### Exceptions du garde-fou (bloc e, chacune justifiée dans le test)

Prestataires permis partout : SamirPay (D6), Wave, Orange Money. Fichiers d'exploitation : `lib/env.ts`,
`lib/integrations/real-mode.ts`, `lib/push/config.ts`, `app/api/auth/sms-hook/route.ts`, routes `app/api/dev/**`, et le
catalogue (relu rendu au bloc a). Textes : `EMAIL_CHANNEL_DISABLED`, `RESEND_API_KEY_MISSING` (codes internes d'adaptateurs,
jamais affichés) ; « Configuration MTarget incomplète sur le serveur. » (message d'exploitation) ; l'erreur JSON de PostgREST de
`securite.db_pre_request` (format imposé ; texte lu : « Votre session est fermée. Reconnectez-vous. ») ; `OUT_OF_STOCK`,
`NO_PORTIONS_LEFT` (`order_create`) et `ORDER_PRICE_CHANGED` (`order_create_checked`, `order_payment_start` ; après la fusion
du 12d, aussi sa recopie d'`order_create_checked` dans `20261228000005_l12d_fermetures_pause.sql`, seule exemption accordée
pour le 12d) : codes internes
d'exceptions attrapées dans la même fonction (le message sert de code de la réponse, qui porte une phrase française).
Règle des erreurs affichées : une erreur d'API identifiée par son code (`error.code === …` ou `instanceof ApiError`) affiche la
phrase française de la route.

Correctif T7 : **61 messages SQL** lus depuis par le bloc (forme `RAISE EXCEPTION '…'`, identifiant en snake_case dans une
phrase) sont listés un par un (fichier, texte exact, raison) : aucun n'arrive à l'écran. Raisons : garde interne d'une
fonction appelée par le serveur seul (43 : paramètre manquant, ligne introuvable ; la route journalise et répond par sa propre
phrase française) ; garde de programmation (2 : type synchrone mis en file par erreur) ; signal attrapé dans la même fonction
pour annuler un bloc (6 : `EVENT_UPDATE_PREVIEW`, `EVENT_ZONES_REFUSED`, « plan refusé », trois « refus » des tables) ; refus
reconnu et traduit par le serveur (3 : `CONTROLLER_HAS_OPEN_SHIFT` deux fois → « Ce contrôleur a une caisse ouverte :
clôturez-la avant de le retirer. », `PRICE_BELOW_MINIMUM` → prix minimum en phrase) ; gardes des tables d'un événement
(déclencheurs, 7 : les écrans passent par les fonctions des tables). Un mot seul en snake_case (`created_at`) est un nom de
colonne lu comme argument : jamais signalé. Les 9 messages renvoyés trouvés par les formes nouvelles (le message du commit
`ddec2e3a0` dit 8 par erreur) sont devenus des phrases (« Événement manquant. Rechargez la page. », « Événement introuvable. Rechargez la page. »,
« Contrôleur introuvable. Rechargez la page. », « Type de pièce inconnu : choisissez une pièce d'identité ou un document de
l'entreprise. », « Le droit d'encaisser se règle événement par événement : choisissez-le pour chaque événement. », « Délai
dépassé vers le service des notifications du téléphone », « Service des notifications du téléphone injoignable : … »).

### Points à décider ou à savoir

1. **M17 partiel** : `OUT_OF_STOCK` et `NO_PORTIONS_LEFT` restent dans `order_create` (cœur des commandes, 12a) : changer ce
   texte oblige à réécrire la gestion de l'erreur (le texte y sert de code). Rien n'arrive à l'écran. À valider, ou à faire
   avec le 12d.
2. **`verify.yml`** : ajout de `avis/**` aux branches qui déclenchent la vérification (sinon aucun run pour cette branche).
3. **B6** : le SMS d'invitation d'un livreur mène à `/courier/invitations`. Au 28/11, le 12d (`bbe9fec97`) n'apporte que
   `/courier/invitations/<id>` (lien de la cloche) ; la page de la liste doit arriver avec le 12d, fusionné avant ce lot
   (décision du 28/11, correctif T6) : **vérifiée après la fusion de main avec le 12d** (`cda1ff47a`) : la page existe, une
   invitation en attente s'ouvre, aucune → « Aucune invitation en attente. » (test T6 de l'audit et `avis2-cv-correctifs` T6,
   runs 835 et 836 ; redirection aussi parcourue par `e2e/lot12d.responsive.spec.ts`).
4. **C3** : refus au démarrage seulement en production ; un essai par tunnel n'est permis que si l'adresse de l'application
   est exactement celle du tunnel déclaré (`EV_DEV_TUNNEL_URL`) et de la forme `https://<nom>.trycloudflare.com` (correctif T5).
5. **C1** : « prénom et initiale » = premier mot et initiale du dernier mot du nom enregistré (« Fatou Sow » → « Fatou S. ») ;
   les données de l'avis gardent le nom (jamais affiché) ; les deux avis entre administrateurs gardent le nom complet
   (exception D3).
6. **Plafond de 2 SMS par heure** (correctif T1) : le plafond du report est celui d'avant le lot (seuls les reports
   comptent) ; la clôture et la première suspension ne sont jamais plafonnées ; seules les bascules répétées entre suspension
   et reprise sont bornées entre elles (2 SMS par heure : une « suspension, reprise, nouvelle suspension » dans l'heure donne
   2 SMS, la cloche et les autres canaux partent toujours).
7. **Paiement non abouti** (correctif T2) : déclenché par l'échec ou l'expiration d'un paiement de la plateforme (pas par une
   annulation par la personne) ; dû seulement à la fin du délai de grâce de SamirPay (2 h après la création du paiement, au
   moins 10 minutes après l'échec) ; annulé si un paiement du même panier réussit, ou si le paiement lui-même est débité tard
   (succès tardif, à rembourser compris). « Rien n'a été débité » n'est donc jamais envoyé avant que ce soit sûr. Même lien
   pour la cloche, la notification et le SMS (observation 4).
8. **D8** (correctif T4) : l'avis part tout de suite, juste avant l'effacement du profil, après la dernière étape qui peut
   échouer (journal pseudonymisé, compte de connexion, sessions) ; une seule tentative : à la fin, les lignes encore en attente
   du compte sont annulées (`ACCOUNT_ANONYMIZED`) et le numéro et l'adresse sont retirés de toutes ses lignes. L'avis part la
   nuit aussi (`SEND`, gardé : une seule tentative, reporter la ferait annuler).

---

## 1. Avis ajoutés (11 types nouveaux)

Textes rendus par le catalogue (`lib/notifications/catalog.ts`) ; SMS mesurés au pire cas par
`tests/parcours/avis2-sms-pire-cas.test.ts` (titre et noms de 110 caractères, 9 999 999 F, adresse de 27 caractères). Email :
sujet « {titre} — Event Village », texte de la cloche, bouton « Ouvrir Event Village » (adresse vérifiée seulement).

| Écart | Type | Qui le reçoit, quand | Canaux | Nuit | Cloche (titre — texte) | SMS au pire cas |
|---|---|---|---|---|---|---|
| A1 | (types existants `EVENT_CHANGED`, `EVENT_SUSPENDED_HOLDER`, `EVENT_REACTIVATED_HOLDER`, `EVENT_CLOSED_HOLDER`) | **titulaire d'une table active qui n'a plus de billet** : report, suspension, reprise, clôture ; une fois par compte ; lien « Ma table » | comme les détenteurs | comme les détenteurs | textes inchangés | textes inchangés |
| A2 | `WITHDRAWAL_REQUESTED` | titulaire du compte, à la demande de retrait (organisatrice ou parrain) ; SMS dû 2 minutes plus tard, annulé si le retrait est déjà versé | cloche, notification, email, SMS | part la nuit | **Demande de retrait enregistrée** — « Votre demande de retrait de 25 000 F CFA vers Wave est enregistrée. Vous serez prévenu dès qu'elle sera versée. Si ce n'est pas vous, ouvrez la page Aide tout de suite. » | `Event Village : demande de retrait de 9 999 999 F CFA vers Orange Money enregistrée. Pas vous ? Ouvrez l'aide : https://app.eventvillage.sn/aide` (144) |
| A5 | `PARTNER_RESUBMITTED_ACK` | partenaire, à l'envoi du dossier complété après un refus | cloche, notification | reporté | **Dossier envoyé** — « Votre dossier complété est envoyé à l'équipe Event Village. Vous recevrez la réponse ici et par SMS. » | — |
| A8 | `SHIFT_DISCREPANCY_VALIDATED` | contrôleur, quand l'écart de sa caisse est validé | cloche, notification | reporté | **Caisse validée** — « L'organisateur a validé votre caisse de « Gala de la Teranga ». » (« L'équipe Event Village… » si un administrateur valide) | — |
| A9 | `CONTROLLER_POST_CHANGED` | contrôleur, porte ou droit d'encaisser changés par l'organisatrice (un avis par enregistrement, jamais pour sa propre porte choisie au scanner) | cloche, notification | reporté, sauf événement à moins de 12 h | **Votre poste a changé** — « Pour « Gala de la Teranga » : votre porte est maintenant « Porte Nord » ; vous pouvez maintenant encaisser en espèces. » | — |
| A10 | `ACCOUNT_WELCOME` | nouveau compte, après l'inscription par code (route d'inscription seulement) | cloche, notification | reporté | **Bienvenue sur Event Village** — « Votre compte est prêt. Retrouvez vos billets, réservations et commandes ici. » | — |
| B9 | `ADMIN_MONEY_SMS` | administrateurs qui reçoivent les alertes d'argent ; un SMS par heure au plus, parties à zéro retirées | SMS | reporté | — (les alertes ont déjà leur cloche) | `Event Village : argent à vérifier : 999 versements à reprendre, 999 incertains, 999 doubles paiements, 999 créances. https://app.eventvillage.sn/admin/finance` (158) |
| A3 (D2) | `REFERRAL_SIGNUP` | parrain, quand une personne s'inscrit avec son code (jamais son nom ni son numéro) | cloche, notification | reporté | **Nouveau filleul** — « Une personne s'est inscrite avec votre code de parrainage. Vous gagnerez une commission sur ses achats. » | — |
| A3 (D2) | `REFERRAL_EARNED` | parrain, à 9 h, commissions gagnées la veille (une fois par jour) | cloche, notification | reporté | **Commissions de la veille** — « Hier, vous avez gagné 3 commissions, 4 500 F CFA en tout. Elles seront disponibles dans 7 jours. » | — |
| A3 (D2) | `REFERRAL_AVAILABLE` | parrain, à 9 h, commissions devenues disponibles (une fois par jour) | cloche, notification, email, SMS | reporté | **Commissions disponibles** — « 4 500 F CFA de commissions de parrainage peuvent maintenant être retirés. » | `Event Village : 9 999 999 F CFA de commissions de parrainage sont disponibles. Retirez-les : https://app.eventvillage.sn/wallet` (127) |
| A4 (D1) | `PAYMENT_NOT_COMPLETED` | acheteur, paiement échoué ou expiré ; une fois par panier ; jamais si un paiement du panier a réussi ; dû 10 minutes plus tard | cloche, notification, SMS (sans email) | reporté | **Paiement non abouti** — « Le paiement pour « Gala de la Teranga » n'a pas abouti. Rien n'a été débité et les places ne sont plus réservées. Vous pouvez réessayer. » (variantes : commande, salle, table, abonnement) | `Event Village : paiement non abouti pour Grande soirée " Ndekk " - l... Rien n'a été débité. Réessayez : https://app.eventvillage.sn/tickets` (140 ; commande, salle, table, abonnement : 140 à 149) |
| D8 | `ACCOUNT_ANONYMIZATION_NOTICE` | personne dont le compte est anonymisé par l'équipe, juste avant l'effacement | SMS, email | part la nuit | — (email : **Votre compte est supprimé** — « L'équipe Event Village supprime votre compte : votre nom, votre numéro et votre adresse vont être effacés. Les paiements passés restent dans les registres comptables, sans votre nom. Pour toute question, ouvrez la page Aide. ») | `Event Village : votre compte est supprimé par l'équipe, vos informations personnelles sont effacées. Une question : https://app.eventvillage.sn/aide` (148) |

Aucun avis enlevé. `ADMIN_ORDER_REFUND_BLOCKED` garde sa ligne SMS, écrite sautée (« Compté dans le SMS regroupé « argent à
vérifier » ») : le remboursement bloqué d'une commande est compté dans le SMS regroupé par son alerte de cloche, jamais deux SMS.

## 2. Canaux ajoutés à des avis existants

| Écart | Type | Canal ajouté | Texte ajouté (SMS au pire cas mesuré) |
|---|---|---|---|
| B1 | `TRANSFER_RECEIVED` (billet reçu) | SMS (part la nuit) | `Event Village : le billet Grande soirée " Ndekk " - l... est dans vos billets, avec un nouveau numéro. https://app.eventvillage.sn/tickets` (138) |
| B2 | `PHONE_CHANGED` (numéro changé) | cloche et notification au compte | cloche **Numéro de téléphone modifié** (texte déjà écrit, fond de l'email) |
| B3 | `EMAIL_ADDED` (adresse ajoutée) | cloche et notification | **Adresse email ajoutée** (texte déjà écrit) |
| B4 | `ACCOUNT_LOGIN_FAILURES` (10 échecs) | cloche et notification | **Essais de connexion échoués** (texte déjà écrit) |
| B5 | `PAYMENT_SUCCESS` (abonnement payé) | SMS ; un seul SMS par abonnement (`SUBSCRIPTION_ACTIVATED` n'en a pas) | `Event Village : paiement de 9 999 999 F CFA confirmé pour votre abonnement. Merci. https://app.eventvillage.sn/partner/subscription` (131 ; « confirmé » et non « reçu » : le « ç » ferait deux SMS) |
| B6 | `ORDER_COURIER_INVITED` (livreur invité) | SMS (reporté la nuit) | `Event Village : Grande soirée " Ndekk " - la nuit des... vous invite à livrer ses commandes. Répondez : https://app.eventvillage.sn/courier/invitations` (151) |
| B8 | `ADMIN_PRODUCT_REVIEW`, `ADMIN_PRODUCTS_REVIEW_BATCH` | notification ; SMS regroupé des validations (`ADMIN_REVIEW_SMS`, au plus un toutes les 30 min) | `Event Village : 999 produit(s) attendent votre validation : https://app.eventvillage.sn/admin/dashboard` (103 ; avec les autres rubriques, total seul au-delà d'un SMS) |
| B9 | `ADMIN_WITHDRAWAL_REJECTED`, `ADMIN_FINANCE_DEBT` | notification ; SMS regroupé « argent à vérifier » (avec `ADMIN_REFUND_TO_RETRY`, `ADMIN_CASHOUT_TO_RESUME`, `ADMIN_CASHOUT_UNCERTAIN`, `ADMIN_DUPLICATE_PAYMENT`) | voir `ADMIN_MONEY_SMS` |
| B10 | `ADMIN_SMS_CAP_GLOBAL`, `_NON_OTP`, `_NEW_NUMBERS` | notification seulement (D4 : jamais de SMS) | — |
| B11 | `ADMIN_EVENT_PUBLISHED`, `_WITHDRAWN`, `_CHANGED`, `_CANCELLED`, `ADMIN_NOTIFICATION_FAILED`, `ADMIN_SMS_DAILY_THRESHOLD`, `ADMIN_SMS_OPTIONAL_80`, `ADMIN_SMS_FORECAST` | notification, reportée la nuit | — |
| B12 | `SUPERADMIN_PROMOTED`, `ADMIN_PHONE_CONFIRMED` ; `ADMIN_BACKUP_CODE_USED` | notification ; cloche et notification | cloche **Code de secours utilisé** (texte déjà écrit) |
| B13 | `EVENT_SUSPENDED_HOLDER` | devient indispensable (plus de préférence), reporté la nuit sauf événement à moins de 12 h ; la page des préférences dit « Reprise d'un événement » et liste « Suspension d'un événement » parmi les messages toujours envoyés ; rappels de table toujours désactivables (D5) | — |
| B14 | `NEW_ORDER` (ventes groupées) | notification, même regroupement de 15 minutes, toujours désactivable, sans email | — |

25 types ont un canal de plus. B15 (règle « commande à moins de 12 h » de la nuit) : sans objet, aucun avis de commande en
cours n'est reporté la nuit.

## 3. Noms et mots corrigés

| N° | Où | Avant | Après |
|---|---|---|---|
| C1 (D3) | `SHIFT_DISCREPANCY`, `CONTROLLER_INVITATION_ACCEPTED`, `CONTROLLER_BECAME_ADMIN` | « La caisse de Fatou Sow… », « Aminata Fall a accepté… » | « Fatou S. », « Aminata F. » (`personShortName`) ; entre administrateurs : nom complet gardé |
| C3 | démarrage (`instrumentation.ts`, `lib/notifications/app-url-guard.ts`) | aucune garde | en production, refus si `NEXT_PUBLIC_APP_URL` dépasse 27 caractères : « [démarrage] Refus de démarrer : l'adresse de l'application (NEXT_PUBLIC_APP_URL) fait N caractères, 27 au plus. Chaque SMS contient ce lien : plus long, certains SMS partiraient en deux messages (facturés deux fois). Choisissez un domaine court… » |
| M1 | carte des notifications du téléphone | message anglais du navigateur | « L'activation n'a pas marché sur ce navigateur. Vérifiez que les notifications sont autorisées, puis réessayez. » |
| M2 | export comptable des organisatrices | `EN_LIGNE`, `ESPECES`, `INVITATION`, `VALIDE`…, identifiant technique | « En ligne », « Espèces », « Invitation », libellé du statut (« Valable »…), « — » sans numéro |
| M3 | préférences, carte, essai, abonnement de l'appareil, catalogue | « Notifications push », « notification push d'essai » | « Notifications du téléphone », « notification d'essai » |
| M4 | `verify-otp` | « Numéro de téléphone et code OTP requis. » | « Entrez votre numéro et le code reçu par SMS. » |
| M5 | scan | « Scan invalide : eventId et payload (…) requis. » | « Scan illisible. Scannez de nouveau ou tapez le numéro du billet. » |
| M6 | 6 routes | « ID événement invalide / requis / manquant. » | « Événement introuvable. Rechargez la page. » |
| M7 | validation des paiements | « (targetId) doit être un UUID valide », « transaction_id SamirPay invalide », « (WAVE ou ORANGE_MONEY) » | « Achat introuvable. Rechargez la page. », « Paiement introuvable. », « Choisissez Wave ou Orange Money. » |
| M8 | 81 fichiers (88 messages) | « Payload JSON invalide. », « Corps JSON invalide. », « Corps de requête illisible (JSON attendu). »… (8 variantes) | « Demande illisible. Rechargez la page, puis réessayez. » |
| M9 | `useServerData`, `DoorList`, `errorMessage()` | message brut d'une erreur hors API | passé au garde-fou `humanToastMessage` (sorti dans `components/ui/human-message.ts`, réexporté par `Toast.tsx`) |
| M10 | affectations | « … est en statut PUBLIE. Seuls … (VALIDÉ ou PUBLIÉ) » | « L'événement « … » n'est pas encore validé ou en ligne : seuls les événements validés ou en ligne peuvent être affectés. » |
| M11 | schémas de validation (gardés : testés) | « Le code OTP doit comporter exactement 6 chiffres », « (WAVE ou ORANGE_MONEY) » | « Le code reçu par SMS comporte 6 chiffres. », « Choisissez Wave ou Orange Money. » |
| M12 | revue des produits (admin) | « Failed to fetch » | « Connexion impossible. Vérifiez votre réseau, puis réessayez. » |
| M13 | comptes (admin) | « Statut invalide : ACTIF ou SUSPENDU. » | « Choisissez « Actif » ou « Suspendu ». » |
| M14 | anonymisation (admin) | « ID utilisateur requis. » | « Compte introuvable. Rechargez la page. » |
| M15 | nom du type (supervision) | « Code de connexion (Supabase) » | « Code de connexion (envoyé à la connexion) » |
| M16 | supervision, envoyeur, adaptateur | « Notification push », « Charge refusée par le service push (413). », « (HTTP 413) » | « Notification du téléphone », « Message trop long pour le service des notifications du téléphone. » |
| M17 | SQL | `SIMULATION_MISMATCH` | « L'envoi ne correspond pas au mode du paiement : un versement simulé ne part jamais en réel, ni l'inverse. » ; `OUT_OF_STOCK`, `NO_PORTIONS_LEFT`, `ORDER_PRICE_CHANGED` gardés (point 1) |
| bloc e | 24 messages trouvés par le garde-fou étendu | « pageSize », « adminId », « userId requis », « partnerId et docType », « includeContacts », « confirmOpenShifts », « eventId obligatoire », « controllerId », « canAcceptCash », « applyConstraints », « targetType », « service push » | phrases simples (« Compte introuvable. Rechargez la page. », « Contrôleur introuvable. Rechargez la page. », « La lampe n'est pas disponible sur ce navigateur. »…) |

Garde-fou (`tests/schema/design1b-mots.test.ts`, bloc e) : 568 fichiers serveur, 1 724 messages ; 623 fonctions SQL (dernière
définition), 1 039 messages ; erreurs affichées ; exports : **0 faute** (exécution locale, statique).

## 4. Runs

Résultats lus par l'API GitHub et les fichiers bruts de `ci-results` (jamais par git).

| Run | Commit | Contenu | Résultat |
|---|---|---|---|
| 785 | `c8467d02b` | rapide n°1 (2b), 47 suites | 46/47 ; typecheck et lint OK ; rouge : mon test 2b.2 (heure d'envoi calculée avant la reprise) → corrigé |
| 786 | `dadddfacf` | rapide n°2 (2c), 172 suites | 170/172 ; rouges : bouton d'email imposé (« Ouvrir Event Village »), raisons « sans objet » des liens → corrigés |
| 788 | `7f77df887` | rapide n°3 (2a à 2h), 211 suites | **coupé à 60 min** (liste trop longue), aucun journal de suites |
| 791, 792 | `0aded0997`, `3134434de` | rapide n°4 en deux moitiés (106 + 107 suites), en parallèle | 59/106 et 61/107 : deux cascades d'invariants causées par mes tests (commission rendue disponible trop tôt : w18 ; numéro changé sans l'authentification : v), 2 erreurs de compilation dans mes tests, une trentaine d'attentes de canaux exacts, un défaut de B14 (notification des ventes reportée la nuit qui retenait la série) → corrigés (`d4ad50569`) |
| 795, 794 | `f2e1b05ce`, `e90c881ac` | rapide n°5 en deux moitiés | 103/106 et 106/107 ; typecheck et lint OK ; rouges : 3 attentes (nombre de lignes, SMS « billet reçu » au destinataire), un second défaut de B14 la nuit (cloche suivante décalée à 07 h 15) → corrigés (`d5604f64e`) |
| 798 | `d5604f64e` | rapide ciblé, 15 suites (regroupements, attentes corrigées) | **15/15 vert**, typecheck et lint OK |
| **799** | `d1696243d` | **run complet unique** (4 lots, e2e, responsive, budgets, mesure mobile) | **652/653** ; e2e vert ; budgets OK ; mesure 96/94/93 (1re tentative valide) ; responsive 0 défaut bloquant ; rouges : `recette-matrice` (11 références de lignes décalées → recalées) et le spec `carte-b3` sombre (repère d'Explorer non apparu en 30 s ; ni Explorer ni la carte touchés ; vert en clair ; déjà intermittent au lot 12b) |
| 804 | `15f043bc7` | rejeu : `recette-matrice` + responsive complet | **vert** : 1/1, responsive 249 specs passés, 196 résultats, 0 défaut |

Les moitiés B sont parties sur des branches jumelles (`avis/phase2-b`, puis `avis/phase2-c`) pour tourner en même temps que
les moitiés A sans s'annuler (la vérification annule le run en cours d'une même branche) ; elles sont à supprimer.

## 5. Poids et mesure mobile

Avant : run complet de main 782 (`2a02223f1`, 2e tentative). Après : run complet 799 (`d1696243d`). Budgets jamais relevés.

| Route | Fichiers avant → après | JavaScript gzip avant → après | Écart | Budget | Statut |
|---|---|---|---|---|---|
| `/` | 18 → 18 | 215 587 → 215 615 o | +28 o | 226 342 o | OK |
| `/events/[id]` | 17 → 17 | 224 522 → 224 582 o | +60 o | 233 316 o | OK |
| `/tickets` | 20 → 20 | 240 960 → 241 013 o | +53 o | 250 417 o | OK |
| `/controller/scanner` | 16 → 16 | 225 251 → 225 323 o | +72 o | 234 911 o | OK |
| `/billet/hors-ligne` | 15 → 15 | 214 201 → 214 229 o | +28 o | 224 268 o | OK |
| `/explore` | 19 → 19 | 226 214 → 226 242 o | +28 o | 235 712 o | OK |

Mesure mobile (Lighthouse, médiane de 5 passages, seuil 90 ; 1re tentative valide) :

| Page | Avant (782) | Après (799) |
|---|---|---|
| Accueil | 94 | **96** (TBT 230 ms) |
| Fiche d'un événement | 93 | **94** (TBT 255 ms) |
| Mes billets | 93 | **93** (TBT 313 ms) |
| Réaction au toucher | 88 ms | 96 ms (seuil < 200 ms) |

Responsive (run 799) : 196 résultats (page × thème), **0 défaut bloquant** (public 33 pages, administration 20,
organisatrice 40, scanner 5).

## 6. Essais pour un non-développeur

À faire sur un serveur d'essai avec les migrations appliquées (comptes de test, téléphone qui reçoit les SMS, notifications
du téléphone activées dans « Profil › Notifications »). Entre 1 h et 7 h (heure de Dakar), les avis marqués « reporté » partent à
7 h ; les autres partent tout de suite.

1. **Table d'un événement** : achetez une table, envoyez toutes ses places à d'autres numéros, puis faites reporter
   l'événement de plus de 24 h par l'organisatrice. Le titulaire reçoit un SMS « … reporté au … Remboursement total possible … »,
   une cloche et une notification qui ouvrent « Ma table ». Suspendre puis reprendre l'événement : un avis chacun. Une troisième
   bascule dans la même heure : cloche seulement, pas de troisième SMS.
2. **Retrait** : demandez un retrait. Tout de suite : cloche « Demande de retrait enregistrée » et notification ; 2 minutes plus
   tard, un SMS « … Pas vous ? Ouvrez l'aide … ». Si le retrait est versé avant 2 minutes : seul le SMS « votre retrait … a été
   versé » arrive.
3. **Dossier complété** (partenaire refusée qui renvoie son dossier) : cloche « Dossier envoyé ».
4. **Contrôleur** : l'organisatrice change sa porte ou lui donne le droit d'encaisser : cloche « Votre poste a changé ». Le
   contrôleur qui choisit lui-même sa porte au scanner ne reçoit rien. Écart de caisse validé : cloche « Caisse validée ».
5. **Inscription** : créez un compte avec le code reçu par SMS : cloche « Bienvenue sur Event Village ».
6. **Billet reçu** : acceptez un billet transféré : en plus de la cloche, un SMS « le billet … est dans vos billets ».
7. **Abonnement** : payez un abonnement : un seul SMS « paiement de … confirmé pour votre abonnement ».
8. **Numéro, adresse, connexions** : changer son numéro, ajouter une adresse, ou 10 mots de passe faux : en plus du SMS et de
   l'email, une cloche et une notification.
9. **Suspension** : coupez « Reprise d'un événement » dans les préférences, puis faites suspendre un événement dont vous avez
   un billet : l'avis de suspension arrive quand même ; celui de la reprise, non.
10. **Paiement non abouti** : lancez un achat et laissez le paiement échouer : 10 minutes plus tard, SMS « paiement non abouti
    … Rien n'a été débité », cloche et notification. Un second échec du même panier ne renvoie rien ; si vous payez le même
    panier dans les 10 minutes, rien n'arrive.
11. **Parrainage** : un filleul s'inscrit avec votre code : cloche « Nouveau filleul ». Le lendemain à 9 h : « Commissions de la
    veille » ; le jour où elles deviennent disponibles, à 9 h : SMS « … de commissions de parrainage sont disponibles ».
12. **Administrateurs** : plusieurs alertes d'argent en moins d'une heure : un seul SMS « argent à vérifier : … », au plus un
    par heure. Un produit à vérifier : il entre dans le SMS « … attendent votre validation ». Un plafond de SMS atteint :
    notification, jamais de SMS.
13. **Anonymisation** : un super-administrateur anonymise un compte de test : juste avant, ce compte reçoit un SMS « votre
    compte est supprimé par l'équipe… » et un email (adresse vérifiée).
14. **Noms** : un écart de caisse affiche « La caisse de Fatou S. » à l'organisatrice ; l'export comptable montre « En ligne » et
    « Valable » au lieu des codes.

---

## 7. Correctifs après contre-vérification

Contre-vérification : `docs/audit-avis-phase2.md` (branche `avis/cv-rouges`, `991a5c26c`), aucune faille critique, T1 à T3
moyens, T4 à T7 faibles, six observations. Les trois suites de l'audit sont reprises dans la branche (`a82692ca2`) ; une seule
modification, convenue le 28/11 (T2, lignes 111 à 114, voir « Tests existants modifiés »). Migrations 01 à 06 modifiées en
place (une définition par fonction dans le lot) ; une seule migration nouvelle, `20261230000007`, pour T4. Commits :
`fc86cc882` (T1 à T5, observations), `ddec2e3a0` (T7), `415203991` (T2 de l'audit), `a58cb1359` (tests des correctifs).
Test des correctifs : `tests/parcours/avis2-cv-correctifs.test.ts` (un test par correctif, en plus de ceux de l'audit).

| Trou | Correctif | Preuve | Avis et textes modifiés |
|---|---|---|---|
| **T1** plafond étendu aux avis d'état : report et clôture sautés | `notif_holder_sms_count` ne compte plus que suspension et reprise ; `notif_holder_status_sms_cap` ne plafonne jamais la clôture ni la première suspension ; `event_change_notify` reprend le plafond d'avant le lot (seuls les `EVENT_CHANGED`) — migration 01 | audit T1 a et b ; lot : première suspension après deux reports (`avis2-cv-correctifs` T1), troisième bascule toujours sautée (`avis2-titulaires-table` 2b.2, inchangé) | aucun texte ; SMS de report et de clôture rendus (comme avant le lot) |
| **T2** « Rien n'a été débité » avant que l'échec soit définitif | échéance `GREATEST(échec + 10 min, création + 2 h)` ; annulation aussi quand le paiement est débité tard (`SUCCESS`, `PARTIAL`, `REFUND_PENDING`, `REFUNDED`) — migration 05 | audit T2 (lignes 111 à 114 convenues ; ligne 127 inchangée) ; lot : échec devenu définitif → un seul SMS, lien de la cloche (`avis2-cv-correctifs` T2) | SMS des billets : « Event Village : paiement non abouti, rien n'a été débité. Réessayez : https://app.eventvillage.sn/events/<id> » (141 caractères) ; autres achats : texte inchangé |
| **T3** commissions annoncées non retirables | montant = plus petit du total devenu disponible et de `finance_account_balance(parrain, 'PARRAINAGE')->'withdrawable'` (gel et retraits compris), rien s'il est nul ; commission avec `cancelled_at` jamais comptée la veille — migration 05 (recopie de `notification_daily_checks`) | audit T3 a (déjà retirée) et b (gelée) ; lot : deux commissions, une seule retirable → seul son montant (`avis2-cv-correctifs` T3) | montant de « Commissions disponibles » (texte inchangé) |
| **T4** numéro effacé gardé dans la boîte d'envoi ; avis avant une étape qui peut échouer | avis déplacé après la révocation des sessions, juste avant l'effacement du profil ; `notification_outbox_anonymize` (rôle de service) : lignes en attente annulées `ACCOUNT_ANONYMIZED`, numéro et adresse vidés ; recopie de `notification_outbox_guard` (vider seulement, sous `notif.anonymize`) — migration 07, `lib/admin/admin.service.ts` | audit T4 ; lot : avis après le compte de connexion, ligne en attente annulée, garde toujours fermée, compte non anonymisé refusé (`avis2-cv-correctifs` T4) ; D8 du lot inchangé | motif « Compte supprimé : plus aucun envoi » (supervision) |
| **T5** exemption du tunnel non bornée | exemption seulement si `NEXT_PUBLIC_APP_URL` = `EV_DEV_TUNNEL_URL` et `https://<nom>.trycloudflare.com` — `lib/notifications/app-url-guard.ts` | audit T5 (2 tests) ; lot : 5 refus, 1 admis (`avis2-cv-correctifs` T5) | aucun |
| **T6** page `/courier/invitations` absente | lien du SMS gardé (décision du 28/11 : la page arrive avec le 12d, fusionné avant) | audit T6 : rouge au 822 (page absente), **vert après la fusion du 12d (835)** ; lot : SMS → `/courier/invitations`, une invitation en attente renvoyée (la page l'ouvre), aucune après la réponse (« Aucune invitation en attente. ») (`avis2-cv-correctifs` T6, 836) | aucun (texte du SMS inchangé : pas de nouveau pire cas) |
| **T7** formes qui passent le garde-fou ; 68 messages SQL jamais lus | bloc e élargi (voir « Exceptions du garde-fou ») ; 61 gardes SQL internes listées ; 9 messages renvoyés corrigés | audit T7 (12 formes sur 12 attrapées en local) ; `design1b-mots` vert sur le code réel | 9 messages (voir « Exceptions du garde-fou ») |
| Observation 2 : porte A → B → A annoncée | seule la première mise à jour différée d'une affectation dans la transaction décide (son OLD est l'état de départ) — migration 02 | `avis2-cv-correctifs` : A → B → A aucun avis, A → B un avis | aucun |
| Observation 3 : deux « et » | « A, B et C » | `avis2-cv-correctifs`, pire cas à 153 caractères | SMS des validations |
| Observation 4 : liens différents cloche et SMS | un seul lien : page de l'événement (billets), sinon la liste de l'achat (`/orders`, `/halls/reservations`, `/tables/reservations`, `/partner/subscription`) | `avis2-cv-correctifs`, `notif-modeles`, `avis2-parrainage-paiement` | cloche des commandes et réservations : liste au lieu de la fiche ; SMS des billets (voir T2) |
| Observation 5 : notification des alertes d'argent et des plafonds de nuit | `night_policy = 'DEFER'` pour `ADMIN_WITHDRAWAL_REJECTED`, `ADMIN_FINANCE_DEBT`, `ADMIN_SMS_CAP_GLOBAL`, `_NON_OTP`, `_NEW_NUMBERS` (registre et catalogue) — migration 04 | `avis2-cv-correctifs` ; registre = catalogue (`f4-messages`) | aucun |
| Observation 6 : chiffres du rapport | « + 8 exclusions » à G.49 ; B6 réécrit | ce rapport | — |
| Observation 1 : anonymisation la nuit | gardé `SEND` (une seule tentative : reporter la ferait annuler) | — | — |

### Fusion de main avec le lot 12d (`cda1ff47a`, commit de fusion `b64127ca1`)

- **Conflits** (ajouts des deux côtés), résolus en gardant les deux lots ligne par ligne, aucune assertion retirée :
  `tests/parcours/notif-modeles.test.ts` et `notif-outbox.test.ts` (ligne d'`ADMIN_PRODUCTS_REVIEW_BATCH` avec la notification
  de ce lot, puis les 14 types du 12d) ; `tests/parcours/email-regle-envoi.test.ts` (liste G.49 = réunion des deux listes, les
  deux commentaires gardés) ; `docs/recette-billetterie.md` (4 lignes en conflit, ne différant que par les numéros de lignes :
  6 références recalculées d'après le texte du test cité ; `recette-matrice` vert). `lib/notifications/catalog.ts`,
  `catalog-types.ts` et `outbox-labels.ts` fusionnés sans conflit.
- **Recopies** : aucune fonction recopiée par les deux lots (le 12d : `order_view`, `order_close_apply`,
  `order_payable_refusal`, `order_quote`, `order_create_checked`, `order_venue_menu`, `order_refund_payment` ; ce lot :
  `notification_outbox_claim` et ses 12 autres recopies) ; `migration-avis2-rejouable` et `migration-lot12d-rejouable` verts (835).
- **Garde-fou des mots (bloc e)** : exemption accordée pour la recopie d'`order_create_checked` par le 12d
  (`20261228000005_l12d_fermetures_pause.sql|ORDER_PRICE_CHANGED`). **Déplacement (accord du 28/11)** : les deux exemptions
  d'`order_refund_payment` (« order_refund_payment : paiement de commande … introuvable », « order_refund_payment : part … hors
  bornes ») passent de `20261130000006_l12a_etapes.sql` à `20261228000003_l12d_absence_signalement.sql`, textes identiques,
  raison complétée (« recopie d'order_refund_payment par le lot 12d »). Raison du déplacement : les exemptions sont rangées par
  fichier et le bloc ne lit que la DERNIÈRE définition de chaque fonction, désormais dans le fichier du 12d ; la CI du 12d ne
  les voyait pas, car la lecture des `RAISE EXCEPTION '…'` vient du correctif T7 de ce lot. Aucune autre exemption.
- **Types du 12d sous les règles de ce lot** : `ORDER_COURIER_AT_DOOR` (SMS, `SEND`) part la nuit, SMS et notification, hors du
  budget des SMS facultatifs (famille essentielle) ; `ORDER_ABSENCE_DECIDED_PRO` : notification reportée la nuit (`DEFER`,
  NIGHT), email non reporté ; G.49 : `ORDER_COURIER_AT_DOOR` exclu (cloche, notification, SMS), `ORDER_ABSENCE_DECIDED_PRO` avec
  email ; registre = catalogue. Test ajouté : `avis2-cv-correctifs` « Lot 12d après la fusion » (835). Le plafond des avis
  d'état (T1) ne touche que suspension et reprise d'un événement : sans effet sur les commandes.

### Runs

| Run | Commit | Contenu | Résultat |
|---|---|---|---|
| 822 | `a58cb1359` | rapide A (61 suites : lot, audit de la phase 2, schéma, catalogue, avis d'événement) | typecheck et lint OK ; 57/61 : audit trous 6/6 et gardes 6/6 verts, statique 28/29 (T6 seul, attend le 12d) ; rouges corrigés : `l11a-textes` (« A, B et C » attendu ancien), `messages-bruts` règle 3 (aide de la boîte d'envoi), deux préparations de `avis2-cv-correctifs` |
| 824 | `262eec69c` | rapide B (76 suites : le reste et les rouges du 822) | typecheck et lint OK ; 75/76 (préparation T1 de `avis2-cv-correctifs`) |
| 826 | `defdae8af` | `avis2-cv-correctifs` | rouge (préparation T1 : une seule ligne de report en attente par détenteur) |
| 827 | `b8c4fb1ba` | `avis2-cv-correctifs` | **vert** (7 tests) |
| 835 | `b64127ca1` | rapide après la fusion du 12d (24 suites : lot, deux audits, 12d, catalogue, G.49, garde-fou, recette, recopies, droits) | typecheck et lint OK ; **24/24** |
| 836 | `b94aece1e` | `avis2-cv-correctifs` (T6 du parcours), audit statique | **2/2** |
| 837 | `39a766b35` | run complet après la fusion du 12d | rouge : tests 1/4 165/166 (`essai-reel-demarrage` : tunnel non déclaré dans la préparation, refusé par la garde T5 en production ; préparation corrigée, voir « Tests existants modifiés ») ; responsive 1 défaut (erreur d'hydratation React 418 connue, fiche publique d'une salle, clair, 1 024 px) ; tests 2/4 à 4/4, typecheck, lint, e2e, budgets et mesure mobile (1 tentative) verts |
| **842** | `3a6ec59a0` | **run complet après la fusion du 12d** (relance du 837 avec la préparation corrigée) | **vert** : 664/664 suites (4 lots), typecheck et lint, build, poids JavaScript, e2e (captures et fumée), responsive 0 défaut bloquant (198 résultats page × thème), mesure mobile valide (médianes 95/95/91, 1 tentative) ; l'erreur d'hydratation 418 du 837 n'est pas revenue |

### Migrations à appliquer (dans cet ordre, aucune appliquée)

Les sept migrations du lot 12d (`20261228000001` à `20261228000007`, déjà dans `main`) d'abord, si elles ne sont pas encore
appliquées ; puis celles de ce lot, dans cet ordre :

1. `20261230000001_avis_titulaires_table.sql`
2. `20261230000002_avis_nouveaux_simples.sql`
3. `20261230000003_avis_canaux.sql`
4. `20261230000004_avis_admins.sql`
5. `20261230000005_avis_parrainage_paiement.sql`
6. `20261230000006_avis_mots.sql`
7. `20261230000007_avis_cv_anonymisation.sql`

Ensuite : `03-verification.sql` (entièrement OK attendu).
