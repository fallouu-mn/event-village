# État des lieux des lots 13a à 13g — monétisation, parrainage complet, compte unique, campagnes, administration

Relevé en **lecture seule** le 28/11/2026. Base : `origin/main` à `e916d008c`. Le relevé a commencé à `7fd5f0de1`. Le lot
« avis » phase 2 a été fusionné pendant le relevé ; les lignes citées ont été recalées sur `e916d008c`.

Deux branches en cours ont été lues sans être extraites, et aucune n'a été modifiée :
- `lot12e/statistiques` à `d36c5dfb9` ;
- `deps/next16` à `7984e4dc6`.

Le rapport vit sur la branche `etat/lot13`, à ne jamais fusionner sans accord. Pendant le relevé : aucun test, aucune
construction, aucun run de CI, aucun appel au projet distant, aucune lecture de `.env.local` ni de `.private/`. Chemins
relatifs au dépôt ; `M/` = `supabase/migrations/`.

## À lire en premier

### Verdict

1. **Les lots 13a à 13g n'existent nulle part sous ce nom.** Ni le cahier des charges, ni les rapports, ni les branches en
   cours ne les citent. Le cahier V3.0 ne découpe pas en lots. Il donne treize phases (partie XIX, `docs/CDC-V3.md:614-632`)
   et un ordre en quinze étapes (annexe H, `:758-759`). Les documents du dépôt parlent d'**un seul « lot 13 »** et d'un
   « lot 14 » (§ 0). Le découpage en sept lots ci-dessous est donc **une proposition**. Il est construit à partir de tout ce
   qui est renvoyé au lot 13 et de ce qui reste du cahier, comme pour les lots 11c et 12.
2. **Ce que le lot 13 regroupe.** Tout ce qui est renvoyé au lot 13 tient en sept blocs :
   - abonnements et essai (R56) ;
   - mise en avant payante ;
   - parrainage prestataire et taux personnalisés (A5, Q2, Q5, N2) ;
   - suivi du parrainage et ROI ;
   - un compte pour plusieurs services, avec la page publique de la partenaire (R83, R108) ;
   - campagnes de communication ;
   - listes de l'administration (R65), auxquelles je propose de joindre les restes du lot 14 encore ouverts (R64, R68, R99).

   R89 et R101 sont en grande partie corrigés (§ 8.1).
3. **Un blocage passe avant tout : six tests statiques sans borne haute.** Ils font échouer toute recopie future de
   fonctions dont le lot 13 a besoin. Parmi elles :
   - `calculate_referral_commissions` ;
   - les trois fonctions des réglages, donc **tout nouveau réglage** ;
   - `finance_admin_earned` et `finance_admin_payments`.

   L'un d'eux est maintenant dans `main`, avec la fusion des avis : `tests/audit/cvavis2-3-statique.test.ts:29`, contrôle
   S3. Il refuse **toute écriture d'argent** (grand livre, paiements, retraits, commissions) dans une migration
   postérieure au 30/12. Sans un préalable « **13-0** » qui borne ces filtres sans toucher aux assertions, les lots 13a,
   13b, 13c, 13d et 13g ne peuvent pas passer leurs tests (§ 1). C'est une décision pour toi, pas pour le client.
4. **Ce qui existe déjà et ne doit pas être refait :**
   - la grille complète du parrainage en base (annexe A, `M/20261101000006_lot3_commissions.sql:48-55`) ;
   - le calcul N1/N2 sur le revenu net, pour les billets, salles, tables, commandes et abonnements ;
   - le gel, la disponibilité, les régularisations au remboursement et le retrait des commissions ;
   - les trois avis du parrainage (lot avis) ;
   - l'encaissement d'un abonnement côté serveur, sans écran ;
   - la sélection « À la une » de l'accueil, avec un libellé « Sponsorisé » déjà prévu mais fermé ;
   - la vue publique `public_partners`, que rien ne lit ;
   - le modèle multi-rôle `user_roles` ;
   - la file d'envoi des avis, les préférences et les plafonds de SMS.
5. **Pages budgétées.** Seuls deux lots les touchent :
   - **13b** : accueil et Explorer ;
   - **13e** : la coquille, donc les six routes, et la fiche, dont la marge est la plus faible (7 727 octets au run 832,
     `docs/lot12d-rapport.md:64-71`).

   Les autres lots restent dans des écrans non budgétés (espace pro, administration, portefeuille).
6. **Contre-vérification obligatoire pour les sept lots**, pour des raisons différentes :
   - 13a, 13b, 13c et 13g : argent ;
   - 13d : annulation d'une commission pour fraude ;
   - 13e : rôles, suspension et données publiques ;
   - 13f : données personnelles et coût des SMS.

### Découpage proposé

| Lot | Contenu | Taille | Migration | Contre-vérification |
|---|---|---|---|---|
| **13-0 — Préparation** | Bornage des six tests statiques sans borne haute (assertions inchangées). Deux promesses fausses à l'écran corrigées : « présentation publique » de la page pro, et « Contactez le support » à la fin de l'essai. | petit | non | non (relecture) |
| **13a — Abonnements et essai** | 13a-1 serveur : offres aux prix du cahier, abonnement distinct de l'essai, activation transactionnelle en base, fin d'essai et fin d'offre par une tâche quotidienne, avis, fondatrices. 13a-2 écrans : choisir et payer son offre, renouveler ; écran admin des offres et des abonnements. | moyen à gros, en 2 | oui | **obligatoire** |
| **13b — Mise en avant payante** | Demande, validation par Event Village, paiement (nouvelle cible), diffusion sur l'accueil (« Sponsorisé ») et en tête d'Explorer, fin automatique, remboursement si l'événement est annulé, statistiques de la mise en avant. | moyen | oui | **obligatoire** |
| **13c — Parrainage prestataire et taux personnalisés** | 13c-1 : lien « Inviter un prestataire », code accepté à l'inscription pro, relation « prestataire », commission sur les ventes du prestataire, remboursements. 13c-2 : grille modifiable et conditions par personne, avec historique et dates ; statut Ambassadeur daté. | gros, en 2 | oui | **obligatoire** |
| **13d — Suivi du parrainage** | Historique complet dans le portefeuille (§106), filleuls en prénom et initiale ; listes de l'administration (commissions, relations) ; écran Clients/Ambassadeurs (§133) ; statistiques §162 et ROI (§119) ; annulation pour fraude avec motif ; désactivation d'une relation. | moyen | oui (lectures, une écriture d'argent) | **obligatoire** |
| **13e — Un compte, plusieurs services** | 13e-1 : une cliente connectée ouvre un espace pro sans nouveau compte ; la suspension de l'espace pro ne bloque plus le côté client ; choix de l'espace. 13e-2 : page publique de la partenaire (§28), lien depuis la fiche, la salle et l'établissement. | gros, en 2 | oui | **obligatoire** |
| **13f — Campagnes** | 13f-1 : envoi réel par Event Village (type et sujet propres, budget de SMS séparé, désabonnement en un clic, segments, contrôle du contenu, envoi d'essai). 13f-2, après le lancement : programmation, image jointe, tarifs coût/tarif/marge, campagnes payantes des partenaires. | gros, en 2 | oui | **obligatoire** |
| **13g — Administration et finance** | 13g-1 : liste de tous les retraits et de toutes les commissions (R65), recherche d'un billet (R68), journal paginé et filtré (R64). 13g-2 : retraits vers la banque (si le client le veut), écarts de caisse consolidés (R99), comptes paginés, tableau de bord global (§163), finance dans le temps (§161), fiche d'un paiement (§142). | gros, en 2 | oui | **obligatoire** |

### Ordre conseillé et paires en parallèle

0. **Préalables, hors lot 13 :**
   - fusion de `lot12e/statistiques` : 13d et 13g réutilisent son découpage de période et son générateur de classeurs ;
   - fusion de `deps/next16` : React 19 change le terrain de tous les écrans, et aucun lot 13 ne doit toucher `package.json`
     avant elle ;
   - vérification, sur event-village-dev, des migrations de `main` encore à appliquer. D'après les rapports : 12b, 12c et
     12d, et maintenant les sept des avis (`20261230000001-007`). Rien n'a été vérifié ici, aucun appel distant.
1. **13-0**, seul : petit, sans migration. Il touche des fichiers de test que tous les lots suivants liraient.
2. **13c-1 ∥ 13g-1**, avant le lancement. Ils n'ont aucune fonction en commun : 13c-1 recopie
   `calculate_referral_commissions` et les fonctions d'inscription, 13g-1 crée des lectures nouvelles. Point de contact :
   `components/layout/admin-nav.ts` (une ligne) et sa liste figée dans `tests/schema/f3b-ecrans.test.ts:96-140`.
3. **13a-1 ∥ 13c-2.** Aucune fonction commune, à condition qu'aucun des deux ne recopie les trois fonctions des réglages
   (§ 9.2). Les deux gardent leurs paramètres dans leurs propres tables.
4. **13a-2 ∥ 13d.** Écrans différents : abonnement d'un côté, portefeuille et parrainage de l'administration de l'autre.
5. **13e-1 ∥ 13f-1.** 13e-1 touche l'inscription, la session, le middleware, la coquille et la suspension. 13f-1 touche la
   file d'envoi, les préférences et la page des campagnes. Aucun fichier commun trouvé.
6. **13b ∥ 13g-2.** Point commun : la cible de paiement. 13b l'ajoute ; 13g-2 la lit dans la liste des paiements, sans la
   recopier.
7. **13e-2**, puis **13f-2.** 13e-2 et 13b touchent tous deux des pages budgétées : jamais ensemble, sinon la mesure de
   poids ne dit plus qui a grossi quoi.

Ne jamais mettre en parallèle :
- **13c-1 et 13e-1** : même inscription pro, même `partner_register_finalize` ;
- **13a et 13b** : même chemin de paiement, `lib/payments/payment.service.ts` et `lib/payments/confirmation.service.ts` ;
- **13c-2 et 13d** : même page `app/admin/referral/page.tsx`.

### Intervalles d'horodatage réservés

Le lot 12e-1 occupe `20270105…`. Je laisse `20270106` à `20270109` libres pour un correctif urgent. Les intervalles suivent
l'**ordre de fusion conseillé** : les migrations s'appliquent dans l'ordre des horodatages, jamais avec `--include-all`
(`docs/deploiement-projet-neuf.md:82`).

| Lot | Intervalle |
|---|---|
| 13c-1 | `20270110…` à `20270111…` |
| 13g-1 | `20270112…` à `20270114…` |
| 13a-1 | `20270115…` à `20270117…` |
| 13c-2 | `20270118…` à `20270119…` |
| 13a-2 | `20270120…` à `20270121…` (sans doute vide) |
| 13d | `20270122…` à `20270124…` |
| 13e-1 | `20270125…` à `20270127…` |
| 13f-1 | `20270128…` à `20270131…` |
| 13b | `20270201…` à `20270203…` |
| 13g-2 | `20270204…` à `20270206…` |
| 13e-2 | `20270207…` à `20270209…` |
| 13f-2 | `20270210…` à `20270212…` |

Si deux lots en parallèle fusionnent dans l'ordre inverse de leurs intervalles, le second renomme ses migrations au-dessus
de la dernière appliquée, avant sa fusion, avec son test « rejouable ».

### Avant ou après le lancement

| Lot | Mon avis | Pourquoi |
|---|---|---|
| 13-0 | **Avant tout** | Sans lui, les lots d'argent ne peuvent pas passer leurs tests. |
| 13c-1 | **Avant** | Une relation de parrainage se crée à l'inscription et n'est « pas modifiable arbitrairement » (§89). Une prestataire recrutée au lancement sans son lien est perdue pour son parrain, et rien ne permettra de la rattacher ensuite. |
| 13g-1 | **Avant** | Les premières commissions et les premiers retraits arrivent quelques jours après les premiers événements. L'administration doit pouvoir les lister et les vérifier. Le soir d'un événement, retrouver le billet d'une cliente est la première demande du support. |
| 13a | **Juste après, mais avant J+60** | Le cahier ne rend aucun abonnement obligatoire au lancement (§111-114). En revanche, les premiers essais finissent 60 jours après la validation des premières partenaires. À cette date, l'écran dit seulement « Période d'essai terminée … Contactez le support » (`app/partner/subscription/page.tsx:157-160`) et rien d'autre ne se passe. Les promesses fausses sont corrigées avant, par 13-0. |
| 13c-2 | Après, sauf si le client a déjà signé des conditions spéciales avec des influenceurs | Le statut Ambassadeur et ses taux existent déjà. |
| 13d | Après, en partie avant | Le portefeuille montre déjà les dix dernières commissions. Les listes indispensables à l'administration sont dans 13g-1. Le ROI et les statistiques peuvent attendre. |
| 13e-1 | Après | Au lancement, il n'y a pas encore de clientes à convertir. Le sens inverse marche déjà : une partenaire a aussi le rôle client et achète des billets (`lib/auth/roles.ts:64-73`). |
| 13e-2 | Après | La correction de la promesse « présentation publique » est faite avant, par 13-0. |
| 13f | Après | Envoyer des campagnes demande d'abord le consentement, le désabonnement et un budget séparé. Mal réglé, un envoi épuise les SMS des billets. |
| 13b | Après | Il faut d'abord de l'audience ; la sélection « À la une », gratuite, couvre le lancement. |
| 13g-2 | Après | Banque : à l'ouverture seulement si le client le veut (question 33). Les autres points sont du confort d'administration. |

---

## 0. Ce que disent le cahier et les documents (passages exacts)

### 0.1 Le cahier ne connaît pas de lots

> **PARTIE XIX — CHRONOGRAMME** — « 6 | Finance | 3-4 sem. » ; « 7 | Communication | 2-3 sem. » ; « 8 | Parrainage | 2-3
> sem. » ; « 9 | Monétisation | 2 sem. » ; « 10 | API | 2-4 sem. » ; « 11 | Analytics | 2 sem. » ; « 12 | Tests / Pilote |
> 3-4 sem. » (`docs/CDC-V3.md:614-632`)

> **ANNEXE H** — « 1. CADRAGE / UX → 2. SOCLE → 3. MARKETPLACE → 4. ÉVÉNEMENTS + TICKETING → 5. RÉSERVATION TABLES +
> SALLES → 6. COMMANDE & VENTE → 7. FINANCE → 8. COMMUNICATION → 9. PARRAINAGE → 10. MONÉTISATION → 11. API → 12.
> ANALYTICS → 13. TESTS → 14. PILOTE → 15. LANCEMENT. » (`:758-759`)

Le numéro 13 de l'annexe H est « TESTS ». Il n'a aucun rapport avec le « lot 13 » des rapports.

### 0.2 Le « lot 13 » des rapports

> « Le code ne contient aucun plan de lots. Les lots cités ici viennent : de la consigne de ce guide (salles lot 10, tables
> lot 11, commandes lot 12, monétisation et parrainage complet lot 13) ; des décisions écrites du cahier de recette […] ;
> des renvois du rapport du lot 9 bis (`docs/lot9bis-rapport.md:120-172` : lot 13 et lot 14). »
> (`docs/guide/14-non-implemente.md:7-11`)

> « « Renvoyé » : R56, R65, R82, R83, R108 au lot 13 ; R64, R68, R89, R99, R101 au lot 14 » (`docs/lot9bis-rapport.md:57`)

| Renvoi | Texte (`docs/parcours-evenement-complet.md`) |
|---|---|
| R56 (`:4223`) | « Période d'essai sans effet ni rappel, offre fondateur inatteignable, prix des offres hors cahier des charges (§25 à §27), aucun garde-fou d'abonnement à la création » |
| R65 (`:4232`) | aucune liste des retraits ni des commissions côté administration (§131, §132). Voir aussi `:3369` : « La liste complète des retraits reste renvoyée au lot 13 (R65). » |
| R82 (`:4249`) | « WhatsApp absent (§22, §70, §124) » → « renvoyé au lot 13 : WhatsApp hors de la V1 (question Q1 fermée) » |
| R83 (`:4250`) | « Un client ne devient pas partenaire » ; « Second compte nécessaire » |
| R108 (`:4275`) | « « Présentation publique » sans page publique ; hors plateforme limité aux espèces (§76) ; cahier des charges incohérent sur le niveau 2 ; réglages hors du menu ; lien « Restaurants et tables » codé en dur ; écrans qui parlent de services fermés ; activation refusée à un téléphone déjà connecté » |

Décisions déjà prises par le client (`docs/recette-billetterie.md:292-297`) :

> « Q2 — La commission porte sur le revenu net d’Event Village tiré des transactions du prestataire. Construit au lot 13. »
> « Q5 — Au lot 13, avec un historique des changements. »
> « N2 — 2 % partout, sauf d’Ambassadeur vers prestataire : 3 %, au lot 13 avec le parrainage prestataire. La grille en
> base le prévoit déjà (`M/20261101000006_lot3_commissions.sql:48`). »

Autres renvois au lot 13 dans le guide :
- abonnement et essai (§14.5) ;
- mise en avant (§14.6) ;
- parrainage complet (§14.9) ;
- statistiques et ROI du parrainage, publication des offres (§14.12) ;
- compte unique et page publique (§14.13) : `docs/guide/14-non-implemente.md:26-33`, `:268-281`.

Le guide date du lot 9 ter. Plusieurs de ses lignes sont périmées ; elles sont signalées section par section.

### 0.3 Rien dans `docs/apres-lancement.md` ni dans l'état des lieux du lot 12

`docs/apres-lancement.md` ne cite aucun lot 13. Une seule ligne touche ce périmètre :

> « Libellé « Sponsorisé » sur la carte : la mise en avant `SPONSORISE` est rendue par la lecture mais n'a pas de repère
> propre […] L'étiquette n'est pas ouverte à la saisie (`LABEL_NOT_OPEN`) ; décision commerciale à prendre. »
> (`docs/apres-lancement.md:191`)

L'état des lieux du lot 12 (`origin/etat/lot12`, `docs/lot12-etat-des-lieux.md`) s'arrête au 12e.

---

## 1. Préalable 13-0 — tests statiques sans borne haute, deux promesses fausses

### 1.1 Les six filtres sans borne haute

Ces tests comparent une recopie à la « dernière définition d'avant le lot ». Leur filtre n'a pas de borne haute : une
recopie faite par un lot postérieur est comptée comme une seconde recopie du lot audité, ou devient « la définition
d'avant ». Dans les deux cas, le test échoue.

| Test | Ligne | Fonctions verrouillées | Effet sur le lot 13 |
|---|---|---|---|
| `tests/audit/cv12a-3-statique.test.ts` | `:74` `d.file >= FIRST_12A`, puis `lotDefs.length === 1` (`:76`) | `finance_setting_set`, `fin_setting_valid`, `platform_settings_defaults`, `fin_payout_available_at`, `calculate_referral_commissions`, `finance_admin_earned`, `finance_admin_payments`, `notif_cashouts_notify`, `notification_sync_log` | **13c** (commissions), **tout réglage nouveau** (13a, 13b, 13f), **13g** si le relevé « gagné » ou la liste des paiements change |
| `tests/audit/cvavis2-3-statique.test.ts` (dans `main` depuis `e916d008c`) | `:29` `LOT = f >= '20261230'` | S2 (`:188-212`) : une seule recopie de `notification_daily_checks`, `notification_outbox_claim`, `notif_enqueue_grouped`, `account_phone_finalize`, `notif_admin_review_sms`, etc. S3 (`:214-224`) : **aucun INSERT, UPDATE ni DELETE** sur `finance_ledger`, `payments`, `cashouts`, `refunds`, `withdrawals`, `referral_commissions`, `referral_commission_payouts`, `finance_debts` | **13a, 13b, 13c, 13d, 13g** (toute écriture d'argent) ; **13a et 13f** s'ils recopient `notification_daily_checks` ou `notification_outbox_claim` |
| `tests/audit/cv12c-3-statique.test.ts` | `:68` `!LOT(d.file)` | `order_quote_compute`, `product_regulated`, `products_order_guard`, `order_product_regulation_decide` | aucun lot 13 prévu n'y touche, mais un correctif des commandes le ferait échouer |
| `tests/parcours/l12c-statique.test.ts` | `:76` `>= FIRST_12C` | les mêmes, plus `order_daily_portions_set` | idem |
| `tests/audit/cv12d-3-statique.test.ts` | `:107` `before = !_l12d_` | `order_view`, `order_close_apply`, `order_payable_refusal`, `order_quote`, `order_create_checked`, `order_venue_menu` | idem |
| `tests/parcours/f4-recopies.test.ts` | `:121`, `:163` `>= FIRST_F4`, puis `.at(-1)` | `payment_confirm`, `notification_daily_checks`, `notification_outbox_claim`, `notification_preferences_get` et `_set`, etc. | moins grave : une recopie qui **ajoute** des lignes passe, une recopie qui **modifie** une ligne échoue |

Les autres tests de recopie sont bornés et ne gênent pas : `cv11a-5-recopies.test.ts:97` (`LATER`), `cv11b-3`, `cv11c-3`,
`cv11cb-3`, `cv11cc-3`, `cv12b-3`, `l12d-statique` (`< FIRST_LOT`), `cvcb3-3`, et les tests « rejouable » de chaque lot.

En plus des recopies, ces tests interdisent de redéfinir certaines fonctions, quel que soit le lot :
- `migration-d1d-vitrine-rejouable.test.ts:37-40` : `event_favorite_*`, `poster_*` ;
- `cvcb3-3-statique.test.ts:72-76` : `hall_submit`, `venue_*`, `event_transition`, `*_validation_guard`,
  `*_validation_decide` ;
- `textes-techniques-9bis.test.ts:318` : `event_notify`.

Aucun lot 13 n'a besoin de ces fonctions.

**Proposition pour 13-0.** Ajouter à chacun des six filtres une borne haute égale à la fin de l'intervalle du lot audité.
Par exemple :
- `d.file >= FIRST_12A && d.file < '20261201'` ;
- `LOT = f >= '20261230' && f < '20261231'` ;
- pour `cv12d-3`, `before` limité aux fichiers antérieurs au premier `_l12d_`.

Les assertions restent inchangées ; seule la fenêtre change. Chaque test continue de garder la recopie de son lot. Il
cesse seulement de juger les lots suivants, dont les recopies seront gardées par leurs propres tests. Comme les tests
d'audit ne se modifient pas sans accord, **cette décision te revient** (question 0, en fin de rapport).

L'autre voie est de ne jamais recopier ces fonctions. C'est impossible pour 13c, qui doit étendre
`calculate_referral_commissions`, et pour tout lot qui écrit de l'argent, à cause du contrôle S3.

### 1.2 Deux promesses fausses à corriger avant le lancement (textes seuls)

| Écran | Texte actuel | Pourquoi c'est faux | Proposition |
|---|---|---|---|
| `app/partner/profile/page.tsx:176-177` | « Page professionnelle » / « Votre présentation publique sur Event Village… » | Aucune page publique ne l'affiche : aucune route publique de partenaire, `public_partners` n'est lue par rien (`M/20261210000001_cb3_lieux_publics.sql:1039-1052`). Le nom commercial et le logo apparaissent seulement sur la fiche d'un événement, d'une salle ou d'un établissement. | « Ce que les clients voient de vous : votre nom et votre logo sur vos événements, salles et établissements. » |
| `app/partner/subscription/page.tsx:157-160` | « Période d'essai terminée … Contactez le support pour choisir une offre » | Le support n'a aucun outil pour attribuer une offre : aucun écran admin d'abonnement. | « Votre essai est terminé. Rien ne change pour vos ventes ; les offres arrivent bientôt. » (à faire valider, question 1) |

Les tests qui citent ces textes doivent être mis à jour dans le même commit. Aucun test trouvé ne cite l'encart de la page
pro ; la page d'abonnement est citée par `tests/parcours/partenaire-lot7.test.ts:837-850`.

---

## 2. Lot 13a — Abonnements et période d'essai

### 2.1 Ce que demande le cahier

- §25 : « 60 jours d'essai standard. Offre Founders : jusqu'à 90 jours. »
- §26 et annexe D : « STARTER : 2 500 FCFA / mois ou 7 500 FCFA / trimestre ; BUSINESS : 5 000 / 15 000 ; PREMIUM :
  10 000 / 30 000 » ; essai 60 jours, Founders 90 jours « selon offre ».
- §27, droits par offre :
  - Starter : « page professionnelle ; informations ; photos limitées ; catalogue simple ; statistiques de base » ;
  - Business : « fonctionnalités Starter ; catalogue avancé ; vidéos ; statistiques ; outils de gestion » ;
  - Premium : « fonctionnalités Business ; visibilité renforcée ; promotion ; statistiques avancées ; outils marketing ».
- §29 : tableau de bord « abonnement ».
- §129 : administration « validation ; suspension ; abonnement ; activités ; statistiques ».
- §136 : données partenaire « pack ; essai ; date fin ; statut ».
- §108 : « compte Partenaire de base gratuit ; page de base gratuite ».
- §111-§114 : pas d'abonnement obligatoire au lancement pour la billetterie, les salles, les tables et les commandes.
- §100 : les abonnements sont des transactions éligibles au parrainage.

### 2.2 Ce qui existe (ne pas refaire)

**Tables**
- `subscription_plans` : `M/0001_initial_schema.sql:232-243`, avec `billing_period` MONTHLY par défaut et `features` en
  jsonb. Lecture des offres actives : `M/0003_rls.sql:99-100`. Plus aucune écriture REST : `M/20261110000001_lot9ter_rls.sql:33`.
- Sur `partners` :
  - `subscription_plan_id`, `trial_started_at`, `trial_ends_at` : `M/0001:263-265` ;
  - `is_founder` : `M/0008_partner_auth_production.sql:10`.

**Essai**
- `activate_partner_trial` : dernière définition `M/20261103000006_lot6_pros_admin.sql:826-916`, fichier gelé. Elle est
  idempotente. La durée de 60 ou 90 jours est écrite en dur (`:856-861`). Elle repasse le compte EN_ATTENTE à ACTIF et met
  `TRIAL_STARTED` en file (`:900-905`).
- Elle est appelée par `app/api/partner/activation/route.ts:13-84`, à la première visite du tableau de bord d'une fiche
  VALIDE (`app/partner/dashboard/page.tsx:297-330`).

**Lecture**
- `app/api/partner/subscription/route.ts:84-152`, en GET seulement. Les droits affichés sont `max_events`, `max_products`,
  `support` et `analytics` (`:44-63`).
- La page `app/partner/subscription/page.tsx` est en lecture seule. Le menu « Abonnement » existe déjà
  (`components/layout/AppLayout.tsx:202`) : **aucune entrée de coquille à ajouter**.

**Encaissement, sans écran**
1. `POST /api/payments/create` (`app/api/payments/create/route.ts:15-21`) appelle `lib/payments/payment.service.ts:67-95`.
   Fiche VALIDE exigée. Défaut relevé : l'offre est lue **sans filtre `is_active`** (`:68-72`).
2. `finance_compute` (`M/20261101000003_lot3_moteur.sql:47-119`) traite SUBSCRIPTION sans frais de service, avec un
   reversement de 0 et un revenu net égal au prix moins les frais agrégateur.
3. Confirmation : `lib/payments/confirmation.service.ts:93-112` passe le paiement en SUCCESS, puis `activateSubscription`
   (`:115-144`) écrit `subscription_plan_id` et `trial_ends_at = maintenant + 30 jours`, ou 365 si YEARLY (`:132-138`).

**Commission**
- Le déclencheur `trg_payment_success_referrals` (`M/0002_functions.sql:222-235`) appelle `calculate_referral_commissions`
  (`M/20261130000005_l12a_paiement.sql:429-534`). La branche ELSE (`:481-482`) fixe la disponibilité à la confirmation
  plus N jours.

**Avis**
- `TRIAL_STARTED` et `SUBSCRIPTION_ACTIVATED` : cloche, email, notification (`lib/notifications/catalog.ts:1309`, `:1315` ;
  registre `M/20261125000001_f4_registre.sql:91-92`).
- `PAYMENT_SUCCESS` (`catalog.ts:1321`) a reçu le SMS « paiement de … confirmé pour votre abonnement » par le lot avis
  (B5, `M/20261230000003_avis_canaux.sql`).
- `PAYMENT_NOT_COMPLETED` (`catalog.ts:3404`) couvre aussi l'abonnement, avec le lien `/partner/subscription`.

**Tests**
- Parcours : `tests/parcours/lot9bis-abonnement.test.ts:87-125`, `finance-cibles.test.ts:288-307`,
  `notif-abonnement.test.ts`, `partenaire-lot7.test.ts:253-290`, `:837-850`, `commissions-fin-evenement.test.ts:200`.
- Sécurité : `tests/security/r3-fonctions-rpc.test.ts:237` (`activate_partner_trial` non appelable par un client) et
  `r29-ecritures-rest.test.ts:7-8`.

### 2.3 Ce qui manque

1. **Aucune offre n'est créée par une migration.** Seule la base de démonstration en crée trois, à de mauvais prix et sans
   trimestre : Starter 0 F, Business 25 000 F, Premium 50 000 F par mois (`supabase/seed.sql:8-39`). Le réglage hérité
   `subscription_packs` est inerte (`M/20261118000003_f3b_droits.sql:4-8`).
2. **L'abonnement est confondu avec l'essai.** La fin d'un abonnement payé est écrite dans `trial_ends_at`. Il n'existe ni
   table d'abonnements, ni historique, ni statut. Conséquences :
   - payer pendant l'essai **efface les jours d'essai restants** ;
   - un trimestre vaut 30 jours ;
   - l'activation est écrite en TypeScript, hors transaction, après le passage en SUCCESS : si elle échoue, le paiement
     reste encaissé sans abonnement, avec seulement une ligne de journal (`confirmation.service.ts:119-130`).
3. **Rien n'expire.** Aucune tâche ne lit `trial_ends_at` : aucune route de `app/api/cron/*`, aucune fonction SQL en dehors
   de `activate_partner_trial` et `notif_partners_subscription`. Aucun avis de fin d'essai ou de fin d'offre.
4. **Les droits des offres ne sont appliqués nulle part.** Les limites servent seulement à l'affichage. §27 ne définit
   d'ailleurs pas de chiffres : combien de photos pour Starter, par exemple ? (question 2)
5. **Aucun moyen de désigner une fondatrice.** Rien ne pose `is_founder = true`, sauf la base de démonstration, qui le met
   à false.
6. **Aucun écran pour souscrire, payer, renouveler ou changer d'offre.** La page n'importe pas `PaymentModal`.
7. **Aucun écran d'administration** des offres, des abonnements, des essais ou des fondatrices (§129).
8. **Renouvellement de la même offre sans avis** : le déclencheur `notif_partners_subscription`
   (`M/20261103000006:776-815`) ne réagit qu'à un changement d'offre.

### 2.4 Migrations probables (13a-1)

**Tables**
- Élargir `subscription_plans` : prix trimestriel ou une ligne par période, droits chiffrés, ordre d'affichage. Les trois
  offres aux prix du cahier, insérées par la migration elle-même. Le contrôle S3 n'interdit pas `subscription_plans`.
- Nouvelle table `partner_subscriptions` (partenaire, offre, période, début, fin, paiement, statut, motif), avec historique.
- Nouveau paramétrage d'essai : durées 60 et 90 jours **dans une table propre aux offres**, pour ne pas recopier les
  fonctions des réglages (voir 1.1 et 9.2).

**Fonctions nouvelles**
- `subscription_activate(p_payment_id)` : rôle de service, transactionnelle. Elle commence à la fin de l'essai ou de
  l'offre en cours et n'écrase jamais.
- `subscription_quote`.
- Tâche quotidienne `subscription_daily` : rappels, fin d'essai, fin d'offre. Elle passe par une nouvelle route
  `app/api/cron/subscriptions` et une ligne dans `supabase/ops/schedule-crons.sql`. À vérifier : la planification sur le
  projet attendait un feu vert au 19/11 (secrets `ev_` du coffre).
- `admin_subscription_*` : liste, attribution d'une fondatrice, offre offerte. SUPERADMIN, avec motif.

**Recopies, avec leur dernière définition**
- `activate_partner_trial` : `M/20261103000006_lot6_pros_admin.sql:826-916`, fichier gelé, la recopie va dans un nouveau
  fichier. Seulement si la durée devient paramétrable.
- `notif_partners_subscription` : `M/20261103000006:776-808`, déclencheur `:810-815`. Pour l'avis de renouvellement.

**Code**
- `lib/payments/confirmation.service.ts:115-144` : remplacer l'écriture directe par l'appel de `subscription_activate`.
- `lib/payments/payment.service.ts:68-72` : filtrer `is_active`.

**À ne pas recopier**
- `finance_compute` : SUBSCRIPTION y est déjà traité, et le prix vient de l'offre.
- `calculate_referral_commissions` : la branche ELSE suffit, sauf décision contraire de la question 15 (taux prestataire
  sur un abonnement), qui relève de 13c-1.
- `notification_daily_checks` : dernière définition maintenant `M/20261230000005_avis_parrainage_paiement.sql:73-299`.
  Elle est bloquée par S2 et contrainte par `f4-recopies` : une tâche nouvelle vaut mieux.
- `finance_setting_set`, `fin_setting_valid`, `platform_settings_defaults` : bloquées par `cv12a-3` sans 13-0.

### 2.5 Argent et sécurité

C'est un **paiement Event Village**, avec un revenu net pour Event Village, une commission de parrainage et un frais
agrégateur. Quatre risques :
- payer deux fois la même période ;
- une offre désactivée encore payable (`payment.service.ts:68-72`) ;
- un paiement réussi sans activation, puisque l'activation se fait aujourd'hui hors transaction ;
- une fiche suspendue qui paie : refusé aujourd'hui (`:80-89`), à garder.

Aucun remboursement d'abonnement n'existe (question 7).

### 2.6 Avis à prévoir

Tous ces avis sont des étapes importantes, puisqu'il s'agit d'argent. Les SMS ont été mesurés avec l'outil du dépôt
(`lib/notifications/sms-format.ts`) au pire cas : offre « Business », date « 31/12 ». Tous sont en GSM-7, un segment.
Tous sont reportés la nuit de 1 h à 7 h : aucun n'est urgent.

| Type proposé | Moment | Canaux | SMS (caractères) |
|---|---|---|---|
| `SUBSCRIPTION_TRIAL_ENDING` | 7 jours avant la fin de l'essai | 4 canaux | `Event Village : votre essai gratuit se termine le 31/12. Choisissez une offre pour garder vos avantages : https://app.eventvillage.sn/partner/subscription` (154) |
| `SUBSCRIPTION_TRIAL_ENDED` | jour de fin | 4 canaux | `Event Village : votre essai gratuit est terminé. Votre compte reste ouvert ; choisissez une offre : https://app.eventvillage.sn/partner/subscription` (148) |
| `SUBSCRIPTION_EXPIRING` | 3 jours avant la fin d'une offre | 4 canaux | `Event Village : votre offre Business se termine le 31/12. Renouvelez-la pour garder vos avantages : https://app.eventvillage.sn/partner/subscription` (148) |
| `SUBSCRIPTION_EXPIRED` | jour de fin | 4 canaux | `Event Village : votre offre Business est terminée. Votre compte reste ouvert ; renouvelez-la : https://app.eventvillage.sn/partner/subscription` (143) |
| `SUBSCRIPTION_ACTIVATED` (existant) | offre payée ou offerte | cloche, email, notification | pas de SMS, pour garder un seul SMS par paiement (B5 du lot avis) |
| `ADMIN_SUBSCRIPTION_PAID` | abonnement payé | cloche, notification (petite étape) | — |

Aucun nom de personne dans ces avis. Seule la partenaire concernée les reçoit.

### 2.7 Écrans et pages budgétées

| Lot | Écrans touchés |
|---|---|
| 13a-1 | aucun écran (serveur et avis) |
| 13a-2 | `app/partner/subscription/page.tsx` (refonte : comparatif, paiement par `PaymentModal`, renouvellement) ; bandeau du tableau de bord pro (`app/partner/dashboard/page.tsx:511-515`) ; nouvelle page `app/admin/abonnements` et une ligne dans `components/layout/admin-nav.ts`, chargée à la demande, donc hors budget |

**Aucune page budgétée.**

### 2.8 Prestataires

SamirPay, déjà utilisé : frais agrégateur réglés par `finance.aggregator_fee_rate.WAVE` et `.ORANGE_MONEY`, référence de
1,5 % au cahier (§77). Aucun compte nouveau.

### 2.9 Taille et découpage

Moyen à gros. Découpage en **13a-1 serveur** et **13a-2 écrans**. 13a-2 dépend des réponses aux questions 1 à 8.

### 2.10 Questions au client

Questions 1 à 8.

### 2.11 Idées d'expérience, par valeur

1. **Compte à rebours honnête et un seul bouton.** « Il vous reste 12 jours d'essai », avec « Choisir mon offre » qui ouvre
   le comparatif sur l'offre conseillée. Le paiement Wave ou Orange Money se fait en deux gestes, sans quitter la page.
2. **Comparatif en trois colonnes, centré sur ce que la partenaire gagne.** Par exemple « 20 photos, 2 vidéos,
   statistiques de vos ventes par jour » plutôt que des noms de fonctions. Le prix mensuel est écrit à côté du prix
   trimestriel. Le reste est gris pour l'offre en cours.
3. **Renouvellement depuis l'avis.** Le lien du rappel ouvre directement le paiement de la même offre, prérempli.

---

## 3. Lot 13b — Mise en avant payante

### 3.1 Ce que demande le cahier

- §116 : « Homepage ; mise en avant ; position prioritaire ; notification ; campagne ; contenu sponsorisé. »
- §107 : la promotion fait partie des sources de revenu.
- Annexe E : « Mise en avant | Payant | Promotion » et « Homepage | Payant | Promotion ».
- §27 : la « promotion » fait partie de Premium.
- §100 : la promotion est éligible au parrainage.
- §112, §113, §115 : la promotion est une monétisation des tables, des salles et des produits exposés.

### 3.2 Ce qui existe

**La sélection éditoriale « À la une », gratuite**
- Table `home_featured` : `M/20261123000001_d1b_a_la_une.sql:38-87`. Rang, libellé `A_LA_UNE` ou **`SPONSORISE`**, dates,
  motif, auteur. Un placement actif par événement (`:78`). Le service seul y accède (`:82-84`).
- Fonctions :
  - `home_featured_public` (`:256-277`) ;
  - `home_featured_add` (`:285-365`), qui **refuse `SPONSORISE`** avec `LABEL_NOT_OPEN` (`:315-316`) ;
  - `home_featured_reorder` (`:374`), `_set_window` (`:445`), `_remove` (`:517`), `_admin_list` (`:575`),
    `_candidates` (`:646`) ;
  - retrait automatique quand l'événement quitte PUBLIE (`:693-740`).
- Écran SUPERADMIN `app/admin/a-la-une/page.tsx`, avec mot de passe et code administrateur
  (`app/api/admin/a-la-une/_shared.ts:36-49`).
- Badges « À la une » et « Sponsorisé » prêts : `lib/events/catalog-display.ts:64-67`, `featured-labels.ts:8-12`.

**L'accueil**
- `app/_accueil/data.server.ts:87-106` montre la sélection « À la une », sinon « Populaires » (ventes des 7 jours,
  `events_popular`, `M/20261108000003_lot9_decouverte.sql:27-45`), sinon « Prochainement ».

**L'ancienne mise en avant, morte**
- Table `sponsored_promotions` et colonnes `events.is_featured` et `featured_until` :
  `M/20260902000003_event_services_promotions.sql:3-43`.
- La route partenaire refuse tout : « La mise en avant sponsorisée n'est pas proposée pour le moment : seule la billetterie
  est disponible. » (`app/api/partner/events/[id]/promotion/route.ts:13-20`).
- La route admin `app/api/admin/promotions/route.ts:30-94` approuve et écrit `is_featured`, mais **rien ne lit
  `is_featured`**.
- Avis `PROMOTION_DECIDED` : 4 canaux, reporté la nuit (`catalog.ts:1766` ; `M/20261125000001_f4_registre.sql:94`, `:121`).

### 3.3 Ce qui manque

- Aucune cible de paiement « promotion » :
  - `payment_target_enum` (`M/0001:104-111`) n'a que TICKET, ORDER, HALL_RESERVATION, TABLE_RESERVATION, SUBSCRIPTION
    et OTHER ;
  - `finance_compute` refuse tout ce qui n'est pas l'une des cinq premières (`M/20261101000003:67`) ;
  - même absence dans `lib/finance/engine.ts:8` et `lib/validations/payment.ts`.
- Aucun prix, aucune durée, aucune demande de la partenaire, aucun écran admin des demandes.
- Aucune position prioritaire dans Explorer : les seuls tris sont « date » et « prix » (`lib/events/catalog-filters.ts:22`,
  `:167` ; `lib/events/catalog-read.server.ts:34`, `:40`).
- Aucune fin automatique des anciennes promotions : rien ne pose EXPIREE.
- Aucune statistique de mise en avant (vues, ouvertures).
- La « notification » et la « campagne » sponsorisées de §116 dépendent de 13f.

### 3.4 Migrations probables

**Choix conseillé : réutiliser `home_featured` pour la diffusion**, avec le libellé `SPONSORISE` ouvert, plutôt que de
ranimer `sponsored_promotions`. Une table nouvelle, `promotion_orders`, porte la demande, la décision, le paiement et les
dates ; elle crée le placement à la validation du paiement.

**Cible de paiement**
- Valeur d'énumération `PROMOTION`. `ALTER TYPE … ADD VALUE` ne peut pas servir dans la même transaction : il faut une
  migration séparée, et le test « rejouable », qui applique tout dans une transaction annulée, doit en tenir compte.
- L'alternative est d'utiliser `OTHER` avec une colonne `payments.promotion_order_id`.

**Recopies, avec leur dernière définition**
- `finance_compute` : `M/20261101000003_lot3_moteur.sql:47-119`, une seule définition jusqu'ici. Traiter PROMOTION comme
  SUBSCRIPTION : pas de frais de service, reversement 0. **Point d'argent critique.** Avec un reversement supérieur à 0, le
  déclencheur `fin_payment_sale_credit` (`M/20261101000004_lot3_grand_livre.sql:263-296`) **créditerait le prix de la mise
  en avant au compte de l'organisatrice** : il n'exclut que SUBSCRIPTION (`:280`). Recopier aussi `fin_payment_sale_credit`
  pour exclure PROMOTION en défense. Cette fonction écrit au grand livre : S3 de `cvavis2-3` exige 13-0.
- `home_featured_add` (`M/20261123000001:285-365`) ou une fonction nouvelle qui pose `SPONSORISE`.
- `home_featured_public` (`:256-277`), si la rangée mélange les deux libellés.
- Une lecture d'Explorer, pour la position prioritaire. Aucune fonction n'existe : le tri est fait en TypeScript, donc pas
  de recopie.

**Avant de recopier quoi que ce soit, vérifier que ces fonctions ne sont pas verrouillées par un test d'audit.** Aucune ne
l'était sur `e916d008c` : recherche dans `tests/audit` et `tests/schema`.

**Paiement après validation** : voir question 11. Si la partenaire paie après l'accord, aucun remboursement n'est
nécessaire, sauf si l'événement est annulé. Ce remboursement passe par `fin_refund_apply`
(`M/20261101000005_lot3_remboursements.sql:42-82`) sans recopie.

### 3.5 Argent et sécurité

C'est un **paiement Event Village**. Quatre points :
- le crédit organisateur à exclure (ci-dessus) ;
- le remboursement si l'événement est annulé ou retiré pendant la mise en avant ;
- la commission de parrainage, par la branche ELSE, avec le taux prestataire de 13c (question 15) ;
- le contenu de la mise en avant, qui doit passer la validation d'Event Village (§125 : contenu interdit).

### 3.6 Avis à prévoir

| Type | Importance | Canaux | Notes |
|---|---|---|---|
| `ADMIN_PROMOTION_REQUESTED` | petite | cloche, notification | aux administrateurs qui ont le droit ; reporté la nuit |
| `PROMOTION_DECIDED` (existant) | importante | 4 canaux | à recopier pour le nouveau parcours ; reporté la nuit |
| `PAYMENT_SUCCESS` (existant) | importante | 4 canaux | variante « … pour votre mise en avant » déjà prévue par le lot avis (B5, 128 caractères) |
| `PROMOTION_STARTED` / `PROMOTION_ENDED` | petite | cloche, notification | à la fin : « Votre mise en avant de « {titre} » est terminée : {n} personnes ont ouvert la fiche. » |
| `PROMOTION_REFUNDED` | importante | 4 canaux | voir le SMS ci-dessous |

SMS de `PROMOTION_REFUNDED`, mesuré au pire cas, titre tronqué à 30 signes, en GSM-7, un segment :
`Event Village : mise en avant de Grande soirée " Ndekk " - l... annulée. 9 999 999 F CFA vous sont rendus : https://app.eventvillage.sn/partner/events`
(150 caractères).

### 3.7 Écrans et pages budgétées

- Pages budgétées touchées :
  - **accueil** `/` : `app/_accueil/data.server.ts`, rangée mixte. Budget 226 342 octets, marge 10 601 au run 832 ;
  - **Explorer** `/explore` : tri `lib/events/catalog-filters.ts`, `ExploreView.tsx`. Budget 235 712, marge 9 344.
- Le badge existe déjà. Le gros du travail est côté serveur (lecture), donc peu de poids. **À mesurer.**
- Autres écrans :
  - page de l'événement côté partenaire, avec le bouton « Mettre en avant » ;
  - page `app/admin/promotions` : file des demandes, décision, statistiques ;
  - réglage des prix et des durées, dans une table propre, sans recopier les réglages.

### 3.8 Prestataires

SamirPay, déjà en place.

### 3.9 Taille

Moyen.

### 3.10 Questions au client

Questions 9 à 13.

### 3.11 Idées d'expérience, par valeur

1. **Aperçu avant de payer.** « Voici votre événement sur l'accueil », avec la vraie carte, à la vraie place, sur un
   téléphone.
2. **Trois forfaits tout compris** (3, 7 ou 14 jours), avec la date de fin affichée, plutôt qu'un prix par jour à calculer.
3. **Bilan à la fin.** Vues de la carte, ouvertures de la fiche, billets vendus pendant la période, comparés à la semaine
   d'avant.

---

## 4. Lot 13c — Parrainage prestataire et taux personnalisés

### 4.1 Ce que demande le cahier

- §87 : « Lien pour devenir Partenaire Business. »
- §88 : « INVITER UN CLIENT et INVITER UN PRESTATAIRE. Le système conserve la nature du lien. »
- §89 : « Relation enregistrée, non modifiable arbitrairement. »
- §96 : « 7 % N1 — 2 % N2 — 24 mois. »
- §97 : « Prestataire (10 % / 3 %, 36 mois) » pour l'Ambassadeur.
- §98 : « Taux N1/N2 Client, taux N1/N2 Prestataire, durées, statut Ambassadeur, dates. Jamais rétroactif sur les
  commissions acquises. Toutes les modifications sont historisées. »
- §99 : « Paramètres configurables (12 / 24 / 36 mois). »
- §12 : le superadmin « personnalise les taux ; personnalise les durées ».
- Annexe A : la grille.
- Décisions Q2, Q5 et N2 (§ 0.2).

### 4.2 Ce qui existe (ne pas refaire)

**Grille en base, conforme à l'annexe A**
- 5/2/12, 7/2/24, 7/2/24, 10/3/36 : `M/20261101000006_lot3_commissions.sql:48-55`.
- Les lignes « prestataire » existent (`:50`, `:52`) mais **ne sont lues nulle part en production** :
  - `linkReferral` filtre CLIENT_TO_CLIENT (`app/api/auth/register/route.ts:43`, `:56`) ;
  - la page admin aussi (`app/admin/referral/page.tsx:81`) ;
  - `my-stats` aussi (`app/api/referrals/my-stats/route.ts:63`).

**Relations** : `referral_relationships` (`M/0001:580-595`) porte le type, le statut du parrain, les taux N1 et N2 à la
création, la durée et l'échéance. Garde-fous : `chk_no_self_referral` (`:593`), `uq_referred_user` (`:594`), anti-boucle
sur INSERT et UPDATE (`M/0011_referral_codes.sql:83-104`, `M/20261108000001_lot9_securite.sql:566-569`).

**Création à l'inscription d'un client**
- `linkReferral` (`app/api/auth/register/route.ts:25-65`, appelée en `:233`) fige les taux et la durée de la ligne de
  grille du statut **actuel** du parrain : aucune rétroactivité (Q6).
- Un code inconnu est refusé avant la consommation du code SMS (`:139-152`).
- Le code de parrainage est `EV-` suivi des 6 derniers chiffres du téléphone (`M/0011:18-45`). **Il révèle une partie du
  numéro du parrain** (question 22 bis, recommandation ci-dessous).

**Calcul** : `calculate_referral_commissions`, `M/20261130000005_l12a_paiement.sql:429-534`, huit définitions successives.
- Il cherche **seulement le parrain du payeur** : `referred_id = v_payment.client_id` (`:456-457`).
- N1 = arrondi au centime du net × taux, plafonné au net (`:485-486`).
- N2 = taux N2 de la relation N1, plafonné au reste (`:514-515`).
- Même numéro payeur que le parrain : 0 (`referral_self_payer`, `M/20261111000005_lot9quater_argent.sql:56-74`).
- Crédit au compte PARRAINAGE du grand livre à la date de disponibilité (`:502-504`, `:528-530`).

**Remboursement** : `fin_refund_apply` (`M/20261101000005_lot3_remboursements.sql:42-82`) appelle `fin_referral_on_refund`
(`M/20261106000004_lot8_commissions.sql:123-192`), qui annule, proratise ou régularise.

**Statut Ambassadeur** : PATCH `referralStatus` de `app/api/admin/users/route.ts:353`, SUPERADMIN seul. Il n'a ni date de
début ni date de fin.

**Avis du lot avis, dans `main`** (`M/20261230000005_avis_parrainage_paiement.sql`) :
- `REFERRAL_SIGNUP` : cloche et notification, déclencheur sur `referral_relationships` (`:48-70`) ;
- `REFERRAL_EARNED` et `REFERRAL_AVAILABLE` : envoyés à 9 h par `notification_daily_checks` (`:73-299`).

### 4.3 Ce qui manque

**13c-1**
1. **Pas de lien « Inviter un prestataire ».** Un seul lien existe, `<app>/register?ref=<code>`
   (`app/api/referrals/my-stats/route.ts:126`), lu par `app/register/page.tsx:139-147`.
2. **L'inscription pro ignore tout code.** `app/partner/register/page.tsx` et `app/api/partner/register/route.ts` n'ont
   aucun champ de parrainage, et `RegisterPartnerFieldsSchema` (`lib/validations/auth.ts:216-251`) non plus.
3. **Aucune relation CLIENT_TO_PRESTATAIRE n'est jamais créée.**
4. **Le calcul ignore le vendeur.** La décision Q2 demande une commission sur le revenu net tiré des transactions du
   prestataire. Il faut chercher aussi le parrain du propriétaire de `payments.partner_id`.
5. **Deux commissions sur un même paiement** (parrain de l'acheteur et parrain du vendeur) : à trancher (question 14).
   Plafond commun : la somme ne dépasse jamais le revenu net.

**13c-2**
1. Aucune écriture de `referral_config`. La règle admin a été retirée (`M/20261110000001_lot9ter_rls.sql:49`). Aucun
   historique, sauf le déclencheur d'audit générique (`M/0002_functions.sql:392`).
2. Aucune condition par personne : taux N1 et N2 client, taux N1 et N2 prestataire, durées, dates.
3. Statut Ambassadeur sans dates, sans avis, et proposé sur tous les comptes, quel que soit le rôle
   (`app/admin/referral/page.tsx:265-313`).
4. Le texte « La personnalisation des taux n'est pas disponible pour le moment. » est encore affiché
   (`app/admin/referral/page.tsx:224`). Il est figé par `tests/parcours/admin-parrainage.test.ts:265`.

### 4.4 Migrations probables

**13c-1**
- Colonne sur `referral_commissions` pour distinguer le côté acheteur du côté vendeur. `referral_type` existe déjà ;
  l'index d'unicité `idempotency_key` doit séparer les deux côtés.
- Recopie de **`calculate_referral_commissions`** (`M/20261130000005_l12a_paiement.sql:429-534`) : ajout de la branche
  vendeur, recherche du parrain par `partners.user_id`, plafond commun. **Bloquée par `cv12a-3` et `cvavis2-3` S3 sans
  13-0.**
- Recopie de **`partner_register_finalize`** (`M/20261109000004_lot9bis_droits.sql:559-630`, fichier gelé, recopie dans
  un nouveau fichier) pour créer la relation dans la même transaction que la fiche. L'autre voie est une création par la
  route, comme `linkReferral` : déconseillée, car elle n'est pas transactionnelle.
- À vérifier avant d'écrire : `fin_referral_on_refund` (`M/20261106000004:123-192`) traite-t-il déjà plusieurs parrains
  pour un paiement ? Il travaille par `payment_id`, donc probablement oui. Non vérifié en exécution.
- `referral_commissions_realign` (`M/20261109000007_lot9bis_versements.sql:901-952`) : le report à la fin de l'événement
  doit couvrir les commissions côté vendeur.

**13c-2**
- Tables `referral_config_history` et `referral_overrides`, chacune avec auteur, motif, date d'effet et date de fin.
- Fonctions nouvelles : `referral_config_set`, `referral_override_set`, `referral_ambassador_set` (avec dates), en
  SUPERADMIN, avec mot de passe récent.
- La création de relation, dans `linkReferral` et dans la nouvelle fonction de 13c-1, lit la condition personnelle si elle
  existe.
- Une tâche quotidienne remet en STANDARD à la date de fin.

### 4.5 Argent et sécurité

C'est le cœur de l'argent du parrainage : grand livre, plafonds, remboursements, gel. Nouveaux risques à vérifier :
- **double comptage** entre le côté acheteur et le côté vendeur ;
- une partenaire qui achète ses propres billets pour générer des commissions à son parrain ;
- le statut Ambassadeur ou des taux modifiés par un ADMIN, alors que c'est réservé au SUPERADMIN ;
- un effet rétroactif sur des relations déjà créées.

Invariant (f) des suites : `tests/helpers/finance-invariants.ts:14`, `:114-118`.

### 4.6 Avis à prévoir

| Type | Importance | Canaux | SMS (au pire cas, GSM-7, un segment) |
|---|---|---|---|
| `REFERRAL_SIGNUP` (existant) | petite | cloche, notification | variante « Un prestataire s'est inscrit avec votre lien. Vous gagnerez une commission sur ses ventes dès sa validation. » ; jamais son nom |
| `REFERRAL_PROVIDER_VALIDATED` | petite | cloche, notification | — |
| `REFERRAL_AMBASSADOR_GRANTED` | importante | 4 canaux | `Event Village : vous voilà Ambassadeur. Vos prochains filleuls vous rapporteront plus : https://app.eventvillage.sn/wallet` (122). « êtes » est exclu : le « ê » ferait deux SMS. |
| `REFERRAL_CONDITIONS_CHANGED` | importante | 4 canaux | `Event Village : vos conditions de parrainage changent le 31/12 pour vos prochains filleuls. Détails : https://app.eventvillage.sn/wallet` (136) |
| `REFERRAL_AMBASSADOR_ENDING` | importante | 4 canaux | `Event Village : votre statut Ambassadeur prend fin le 31/12. Vos commissions acquises restent à vous : https://app.eventvillage.sn/wallet` (137) |

Tous sont reportés la nuit.

### 4.7 Écrans et pages budgétées

- 13c-1 :
  - portefeuille `app/wallet/page.tsx` : deux boutons de partage (`:993-1023`) ;
  - inscription pro `app/partner/register/page.tsx`, lecture de `?ref=` ;
  - `app/api/referrals/my-stats/route.ts` : taux réels par relation, au lieu de la grille actuelle (`:59-71`).
- 13c-2 : `app/admin/referral/page.tsx`.
- **Aucune page budgétée**, à une condition : ne pas ajouter les taux prestataire au bloc de taux de l'accueil
  (`app/page.tsx:282-302`), qui est budgété.

### 4.8 Prestataires

Aucun.

### 4.9 Taille et découpage

Gros, en deux : **13c-1** (argent : lien, inscription, calcul) puis **13c-2** (réglages et historique).

### 4.10 Questions au client

Questions 14 à 20, et 22 bis.

### 4.11 Idées d'expérience, par valeur

1. **Deux boutons côte à côte**, « Inviter un client » et « Inviter un prestataire ». Chacun ouvre le partage du téléphone
   (WhatsApp, SMS), avec un message déjà écrit et le bon lien. Ce n'est pas un canal WhatsApp de la plateforme (hors V1),
   juste le partage du téléphone.
2. **Simulateur dans le portefeuille.** « Si votre prestataire vend 100 billets à 5 000 F, vous gagnez environ … F. »
   C'est calculé avec le vrai taux et le vrai frais de service.
3. **Changement de taux avec aperçu**, côté admin. « Pour les prochains filleuls de Fatou S., à partir du 01/01 : N1 10 %
   au lieu de 7 %. Commissions déjà gagnées : inchangées. »

---

## 5. Lot 13d — Suivi du parrainage

### 5.1 Ce que demande le cahier

- §106 et §143 : historique « parrain ; filleul ; type ; génération ; transaction ; base de calcul ; taux ; commission ;
  statut ; date ; paiement ».
- §132 : administration « filleuls ; taux ; durées ; commissions ; retraits ; statistiques ».
- §133 : écran « CLIENTS / AMBASSADEURS : rechercher ; activer / désactiver le statut ; modifier taux et durées ; revenus
  générés ; commissions ; ROI ».
- §162 : « nombre de parrains ; nombre de filleuls ; Clients apportés ; Prestataires apportés ; transactions ; revenus
  générés ; commissions ; en attente ; payées ; ROI ».
- §119 : « KPI principal : ROI DU PARRAINAGE ».
- §104 : anti-fraude « auto-parrainage ; faux comptes ; comptes multiples ; boucles ; modification frauduleuse ;
  transactions artificielles ».
- §101 : fraude et rétrofacturation non éligibles.
- §157 : statistiques client « parrainage ; commissions ».

### 5.2 Ce qui existe

**Portefeuille** (`app/wallet/page.tsx`)
- Disponible, en attente, gelé, retraits, créance (`:619-661`) ; retrait avec code SMS (`:668-990`).
- Taux et nombre de filleuls (`:1024-1038`) ; **10 dernières commissions** (`:1040-1067`) ; historique du grand livre
  limité à 50 lignes (`lib/finance/ledger.ts:92-99`).

**Administration**
- « Dû aux parrains » par compte : `finance_admin_owed`, `M/20261117000003_f3a_synthese.sql:464-526`.
- Commissions déduites du « Gagné » : `finance_admin_earned`, `M/20261130000008_l12a_releves.sql:16-108`.
- Créances PARRAINAGE.
- N1/N2 par paiement dans l'ancien rapprochement, route sans écran : `lib/admin/admin.service.ts:128-260`.

**Anti-fraude** : voir 4.2, plus au plus 3 paiements en attente par numéro payeur (`M/20261111000005:7-8`).

**Avis** : les trois `REFERRAL_*` du lot avis (4.2).

### 5.3 Ce qui manque

- Aucune liste des commissions, des relations ou des filleuls côté administration. Aucun gain par ambassadeur. Aucun ROI :
  aucune occurrence de « ROI » dans `app/`, `lib/`, `components/` ni dans les migrations.
- Défauts de `my-stats` :
  - filleuls comptés sans filtre `is_active` ni `expires_at` (`app/api/referrals/my-stats/route.ts:74-92`) ;
  - taux affichés tirés de la grille actuelle (`:59-71`) ;
  - valeurs de repli écrites en dur (`:40`, `:56-57`) ;
  - 10 lignes seulement (`:146`).
- Aucun outil pour **annuler une commission pour fraude**, ni pour désactiver une relation : `is_active` n'est écrit qu'à
  l'insertion.
- Aucune détection de comptes multiples par appareil ou par réseau, aucun plafond par parrain.
- Aucun traitement de la rétrofacturation (« chargeback ») : SamirPay ne fournit pas ce signal, d'après les rapports
  (non vérifié).
- Aucune statistique client (§157).

### 5.4 Migrations probables

- Lectures nouvelles :
  - `referral_admin_commissions`, paginée, avec filtres (statut, type, côté, génération, période, parrain) ;
  - `referral_admin_relationships` ;
  - `referral_admin_ambassadors` (revenus générés, commissions, ROI) ;
  - `referral_stats(période)` ;
  - `referral_my_history`, pour le portefeuille.

  Garde `admin_can(…)` (`M/20261109000004_lot9bis_droits.sql:73`), comme `order_stats_admin` du 12e.
- Une écriture : `referral_commission_cancel_fraud(id, motif)`, SUPERADMIN. Elle passe par une régularisation négative au
  grand livre, sur le modèle de `fin_referral_on_refund`. **Écriture d'argent, donc 13-0 obligatoire.**
- `referral_relationship_deactivate(id, motif)`.
- Réutiliser le découpage de période du 12e (`private.order_stats_period`, branche `lot12e/statistiques`) et le générateur
  de classeurs `lib/orders/xlsx-writer.ts`, une fois fusionnés.

### 5.5 Argent et sécurité

- Données personnelles : un parrain ne voit de ses filleuls que le prénom et l'initiale, jamais le numéro.
- L'annulation pour fraude touche le grand livre : contre-vérification sur les plafonds, le gel et une commission déjà
  retirée (créance).

### 5.6 Avis à prévoir

| Type | Importance | Canaux | SMS |
|---|---|---|---|
| `REFERRAL_COMMISSION_CANCELLED` (fraude, décision d'Event Village) | importante | 4 canaux | `Event Village : 9 999 999 F CFA de commissions annulés après vérification. Détails et recours : https://app.eventvillage.sn/wallet` (130, GSM-7, un segment) ; reporté la nuit |

Les annulations dues à un remboursement normal restent sans avis propre : elles sont trop fréquentes. Elles apparaissent
dans l'historique, avec le motif « billet remboursé ».

### 5.7 Écrans et pages budgétées

- Écrans : `app/wallet/page.tsx` (historique complet, filleuls), `app/admin/referral/page.tsx` (onglets Ambassadeurs,
  Commissions, Statistiques).
- **Aucune page budgétée.**

### 5.8 Prestataires

Aucun.

### 5.9 Taille

Moyen.

### 5.10 Questions au client

Questions 20 à 22.

### 5.11 Idées d'expérience, par valeur

1. **Une frise par commission** : « Gagnée le 03/12 · disponible le 17/12 », avec une barre qui se remplit. On comprend
   enfin pourquoi l'argent n'est pas encore retirable.
2. **« Mes filleuls » en prénom et initiale**, avec ce que chacun a rapporté ce mois-ci, et un tri « qui rapporte le
   plus ».
3. **Côté admin, un grand chiffre** : « Pour 1 F versé aux parrains, Event Village a gagné … F ce mois-ci », avec le
   classement des ambassadeurs en dessous.

---

## 6. Lot 13e — Un compte, plusieurs services, et la page publique de la partenaire

### 6.1 Ce que demande le cahier

- §1 : « **UN COMPTE → PLUSIEURS SERVICES**. Un Partenaire n'a pas besoin de créer plusieurs comptes. »
- §6 : « Principe 1 : Un Client = un compte. Principe 2 : Un Partenaire = un compte pouvant gérer plusieurs activités. »
- §183 : « Un Client possède un compte unique. »
- §192 : vision globale.
- §28 : page professionnelle « nom ; activité ; description ; téléphone ; adresse ; localisation ; photos ; vidéos ;
  produits ; événements ; services ; réservations ».
- §16 et §17 : recherche et découverte de prestataires.

### 6.2 Ce qui existe

**Le multi-rôle est déjà le modèle**
- `user_roles`, avec `UNIQUE (user_id, role)` : `M/20260906000004_user_roles_multi_role.sql:21-28`.
- `has_role` et `auth_user_role` : `M/20261111000003_lot9quater_droits.sql:26-41`, `:54-69`.
- Une partenaire reçoit aussi le rôle CLIENT : `lib/auth/roles.ts:64-73`.

**Inscription pro**
- La route `app/api/partner/register/route.ts` crée un compte neuf :
  - 409 si le numéro ou l'email existe (`:117`) ;
  - `auth.admin.createUser` (`:180`) ;
  - `partner_register_finalize` (`:220`).
- **Une personne connectée voit l'encart « Vous êtes déjà connecté » / « Ce formulaire crée un compte professionnel
  distinct, avec un autre numéro de téléphone… »** (`app/partner/register/page.tsx:396-411`, décision D63 du lot 7,
  `:28-29`).

**Page pro**
- Saisie dans `app/partner/profile/page.tsx` : nom légal et commercial, description, adresse, ville, téléphone, email,
  logo, couverture, activités (`:25-30`, `:215-356`).
- Enregistrement par `partner_profile_update` (`M/20261106000006_lot8_profil.sql:18-75`, gelé).
- Latitude et longitude acceptées par l'API (`app/api/partner/profile/route.ts:28`) mais absentes de l'écran. Ni galerie
  ni vidéo.
- Vue publique `public_partners` : id, nom public, logo, ville, description, statut ; partenaires VALIDE ; lecture par
  anon (`M/20261210000001_cb3_lieux_publics.sql:1042-1052`). **Lue par aucun écran.**
- La fiche d'un événement affiche « Organisateur » avec le nom et le logo, **sans lien** (`app/events/[id]/page.tsx:246-248`,
  `:385-399`). Même chose pour les salles et les établissements (« Proposé(e) par … »).

### 6.3 Ce qui casserait si l'on reprenait simplement le compte connecté

1. `partner_register_finalize` (`M/20261109000004:589-598`) **écrase** le compte : statut EN_ATTENTE, et `referral_status`
   remis à STANDARD. Une Ambassadrice perdrait son statut.
2. Environ 200 routes exigent un compte ACTIF (`requireActiveSession`, `lib/auth/session.ts:60`, `:78`). Pendant l'examen
   du dossier, elle ne pourrait plus acheter de billets.
3. `partner_status_set` (`M/20261117000001_f3a_securite.sql:25-202`) **suspend tout le compte** et révoque les sessions
   (`:102-106`, `:120-122`) : billets et portefeuille deviennent inaccessibles.
4. Redirections :
   - `middleware.ts:318-324` envoie une partenaire de `/login` vers `/partner/dashboard` ;
   - l'espace par défaut après connexion devient `/partner` (`lib/auth/resolve-post-login-route.ts:4-10`) ;
   - le libellé du compte est tiré de `users.role` (`components/layout/AppLayout.tsx:351`).
5. `partners.user_id` **n'est pas unique** : seul l'index `M/0004_indexes.sql:21` existe. Pourtant 37 lectures font
   `.eq('user_id').maybeSingle()`, par exemple `app/api/auth/me/route.ts:50-58`.
6. Le test d'audit `tests/audit/aud-06-partenaire-suspendu.test.ts` exige qu'une partenaire suspendue ne lise plus les
   paiements de ses acheteurs. La garde doit passer de « compte suspendu » à « fiche suspendue », sans rouvrir cette faille.

### 6.4 Ce qui manque

**13e-1**
- Une route « ouvrir mon espace pro » sans création de compte.
- Une fonction SQL qui crée la fiche sans toucher à `users` (statut, parrainage).
- Le découplage entre le statut de la fiche et le statut du compte.
- Le choix de l'espace : une bascule client / pro.
- `UNIQUE (partners.user_id)`.
- L'entrée « Devenir partenaire » qui mène au formulaire. Elle existe déjà pour les clientes (`AppLayout.tsx:238-239`)
  mais aboutit aujourd'hui à « déconnectez-vous ».

**13e-2**
- La route publique de la partenaire, à partir de `public_partners` élargie : activités, événements à venir, salles et
  établissements publiés.
- Le lien depuis la fiche, la salle et l'établissement.
- La galerie et les vidéos (liées aux offres de 13a), la localisation à l'écran.
- La recherche de prestataires (§16), après le lancement.

**Restes de R108**, état sur `e916d008c` :
- réglages dans le menu : corrigé (`components/layout/admin-nav.ts:56`) ;
- lien « Restaurants et tables » : corrigé (`/tables`, `AppLayout.tsx:184`) ;
- statistiques des services fermés : corrigé (`app/partner/stats/page.tsx:24`) ;
- hors plateforme : tables oui, guichet billetterie toujours en espèces seules (`M/20261115000003_finition1_controle.sql:391`).
  Voir 13g-2 et la question 34 ;
- activation d'un contrôleur depuis un téléphone déjà connecté : probablement toujours refusée (`middleware.ts:41`, `:81`,
  `:298`, `:350-369` renvoient vers `/?error=unauthorized_controller`). Interprétation non confirmée par un document, à
  reproduire avant de corriger.

### 6.5 Migrations probables

**Recopies, avec leur dernière définition**
- `partner_register_finalize` : `M/20261109000004_lot9bis_droits.sql:559-630`, gelé. Variante « compte existant ». Si 13c-1
  l'a déjà recopiée, **partir de la recopie de 13c-1**.
- `partner_status_set` : `M/20261117000001_f3a_securite.sql:25-202`. Suspendre la fiche seulement, sauf « suspendre le
  compte » explicite.
- `is_partner_owner` : `M/20261112000005_lot9quinquies_fiche_partenaire.sql:18-34`, garde de la fiche (aud-06).
- `has_role` : `M/20261111000003:26-41`, si le statut de la fiche entre dans la garde.

**Nouveautés**
- Contrainte `UNIQUE (user_id)` sur `partners`, après vérification des doublons sur event-village-dev (rien vérifié ici).
- 13e-2 :
  - recréer ou élargir la vue `public_partners` ;
  - fonction `partner_public_page(id)`, en lecture, rôle de service ;
  - colonnes de vidéos (liens) et de galerie.

### 6.6 Argent et sécurité

Pas de paiement, mais **accès et données personnelles**. Quatre risques :
- une partenaire suspendue qui garde l'accès aux paiements de ses acheteurs (aud-06) ;
- une partenaire qui ouvre l'espace d'une autre ;
- des soldes ORGANISATEUR et PARRAINAGE confondus. Ils sont déjà séparés par `account_kind`
  (`M/20261101000004_lot3_grand_livre.sql:33-37`) ; à garder ;
- la page publique, qui ne doit jamais exposer le téléphone personnel, l'adresse personnelle ou le nom légal sans accord
  (question 25).

### 6.7 Avis à prévoir

| Type | Importance | Canaux | Notes |
|---|---|---|---|
| `PARTNER_SPACE_REQUESTED` | petite | cloche, notification | « Votre demande d'espace pro est reçue. Vos billets et achats restent disponibles pendant l'examen. » |
| Avis existants de validation, refus et suspension | — | — | à réutiliser ; le texte de la suspension doit dire « votre espace pro », plus « votre compte » |

### 6.8 Écrans et pages budgétées

**13e-1 touche la coquille, donc les six routes budgétées** : bascule d'espace et libellé du compte dans `AppLayout.tsx`.
Environ 134 octets par entrée (`docs/lot12d-rapport.md:480`), davantage si l'icône n'est pas déjà importée (`:7-32`).
**À mesurer.**

Une alternative sans coût sur les budgets : mettre la bascule dans le menu du compte (`AccountMenu`, déjà chargé), sans
nouvelle icône.

**13e-2 touche la fiche** (`/events/[id]`, marge 7 727 octets, la plus faible) pour le lien « Organisateur ». La nouvelle
page publique, elle, n'est pas budgétée. La recherche de prestataires toucherait Explorer.

### 6.9 Prestataires

Aucun.

### 6.10 Taille et découpage

Gros, en deux : **13e-1** (compte et sécurité) puis **13e-2** (page publique).

### 6.11 Questions au client

Questions 23 à 27.

### 6.12 Idées d'expérience, par valeur

1. **« Espace client · Espace pro » en un geste**, dans le menu du compte. Le choix est mémorisé sur l'appareil, et la
   personne rouvre l'espace où elle était.
2. **Devenir partenaire sans retaper.** Nom et numéro déjà remplis ; il ne reste que l'activité et les pièces.
3. **Page publique partageable.** Lien court, code QR à imprimer pour le comptoir ou l'affiche, et bouton « Suivre » plus
   tard.

---

## 7. Lot 13f — Campagnes de communication

### 7.1 Ce que demande le cahier

- §120 : « Clients ; Partenaires ; les deux. »
- §121 : « Event Village Info ; Sénégal ; Actualités ; Promotion (profils internes). »
- §122 : « titre ; message ; pièces jointes ».
- §123 : « Clients ; Partenaires ; segmentation ».
- §124 : « SMS ; WhatsApp ; Email ; Push ».
- §125 : « insultes ; propos offensants ; contenu interdit ; contenu inapproprié ».
- §126 : « coût ; tarif ; marge ; canal ».
- §117 : « Le Superadmin configure tarifs, coûts et marges. »
- §150 : automatisation des campagnes.

Décision : WhatsApp hors V1 (R82).

### 7.2 Ce qui existe

**Table `campaigns`** : `M/0007_superadmin_complete.sql:56-71`. Statuts DRAFT, SCHEDULED, SENDING, SENT, FAILED. Le
service seul y accède (`M/20261110000001_lot9ter_rls.sql:54`).

**Route `app/api/admin/communications/route.ts`**
- Droit `communications.manage`.
- Contrôle du contenu (`:64-74`), destinataires (`:79-83`).
- **Toujours en brouillon** (`status: 'DRAFT'`, `:103`), réponse `sendingDisabled: true` (`:133`).

**Page `app/admin/communications/page.tsx`**
- Trois expéditeurs « Event Village Info », « Event Village Sénégal », « Support Officiel » (`:37-41`).
- Canaux SMS et email seulement (`:52`).
- Bandeau « Envoi des campagnes désactivé » (`:219-221`).

**Contrôle du contenu** : `AdminService.moderateContent` (`lib/admin/admin.service.ts:272`), avec une liste de 12 mots.
L'expression `\b` est ASCII et les accents ne sont pas normalisés.

**Files à réutiliser**
- `notification_types`, avec famille ESSENTIAL ou OPTIONAL et sujets (`M/20261103000002_lot6_outbox.sql:57-66` ;
  `M/20261125000001_f4_registre.sql:28-36`).
- `notif_enqueue` (`M/20261111000004_lot9quater_email.sql:156-289`, un destinataire par appel).
- `notification_outbox_claim` : dernière définition maintenant `M/20261230000001_avis_titulaires_table.sql:786-1200`.
- Envoyeur `lib/notifications/dispatcher.ts`.
- Préférences par sujet et par canal : `app/profile/notifications/page.tsx` ; fonctions `notification_preferences_get` et
  `notification_preference_set` (`M/20261125000001:147-208`).
- Lien de désabonnement des emails optionnels vers `/profile/notifications?topic=`, **connexion exigée**
  (`lib/notifications/email-layout.ts:18-20`, `:38-46`).

**Plafonds**
- SMS optionnels : `notif.sms_optional_daily_cap` = 700 par jour (`M/20261105000001_lot7_reglages.sql:30`).
- Garde globale : `SMS_GLOBAL_DAILY_CAP` (`lib/sms/sms-guard.ts:1-25`, `lib/env.ts:62-70`).

### 7.3 Ce qui manque

1. **L'envoi réel.** Il faut un type et un sujet propres, par exemple « Actualités et offres d'Event Village », absent des
   cinq sujets actuels, et une mise en file en masse : `notif_enqueue` traite un destinataire à la fois.
2. **Un budget de SMS séparé.** Une campagne OPTIONAL de plus de 700 SMS épuiserait les rappels du jour. En ESSENTIAL,
   elle contournerait la garde globale (`lib/sms/sms-guard.ts:13-16`).
3. **Un désabonnement en un clic sans connexion** (jeton signé), et une mention de désabonnement dans le SMS.
4. **Des destinataires fiables.** Aujourd'hui « tous » inclut les comptes suspendus et les partenaires non validées, et les
   lectures sont plafonnées à 1 000 lignes (`supabase/config.toml:18`). Il manque aussi des segments : ville, activité,
   acheteurs récents, clients et partenaires ensemble.
5. **Une validation serveur des champs.** Une valeur « WHATSAPP » est acceptée aujourd'hui.
6. **Un contrôle du contenu réel** : accents, liens, liste réglable.
7. **Les profils §121 « Actualités » et « Promotion »**, le canal notification du téléphone et la cloche.
8. **Le suivi par campagne** : envoyés, refusés, désabonnés. `delivered_count` n'est jamais tenu.
9. **13f-2** :
   - programmation : `scheduled_at` n'est jamais lu, aucune tâche ;
   - image jointe ;
   - tarifs coût, tarif et marge par canal. Seule la clé morte `communication_tariffs` existe
     (`M/0007_superadmin_complete.sql:43-47`), et sa route a été retirée en finition 3b ;
   - campagnes payantes des partenaires.

### 7.4 Migrations probables

**Nouveautés**
- Type `CAMPAIGN_MESSAGE` (OPTIONAL) et sujet nouveau. Ajouter la valeur aux contraintes de sujet
  (`M/20261125000001:28-36`) et à `EmailTopic` (`lib/notifications/email-layout.ts:30`).
- `campaign_enqueue(p_campaign_id)` : mise en file par lots, en respectant les préférences, le compte bloqué et le numéro
  vérifié.
- `campaign_unsubscribe(jeton)`.
- Colonnes de segment, de suivi et de jeton sur `campaigns`.

**Budget séparé**
- Le mieux : un compteur propre aux campagnes **dans une table propre**, lu par la mise en file elle-même, sans recopier
  `notification_outbox_claim`.
- À défaut, la recopie de `notification_outbox_claim` (`M/20261230000001:786-1200`) est contrainte par `f4-recopies`
  (aucune ligne modifiée) et bloquée par `cvavis2-3` S2 sans 13-0.

**À ne pas recopier** : `finance_setting_set` et les deux autres fonctions des réglages (bloquées par `cv12a-3`). Garder
le budget et les heures dans une table propre aux campagnes.

### 7.5 Argent et sécurité

- **Coût** : chaque SMS est payé à MTarget.
- **Données personnelles** : numéros et emails de toute la base, segments.
- **Abus** : un compte ADMIN compromis peut envoyer un message frauduleux à tous les clients. Prévoir un code
  administrateur récent et une confirmation avec le nombre de destinataires et le coût estimé.
- Consentement et désabonnement : à faire confirmer par un juriste au regard de la loi sénégalaise sur les données
  personnelles (question 30).

### 7.6 Avis à prévoir

- La campagne elle-même est OPTIONAL. Elle ne part **jamais la nuit**. Je recommande une fenêtre plus stricte pour la
  publicité, de 9 h à 20 h (question 29).
- Côté administration, petites étapes :
  - `ADMIN_CAMPAIGN_SENT` (cloche, notification) : « Campagne « {titre} » envoyée à {n} personnes ; {m} refusées. » ;
  - `ADMIN_CAMPAIGN_BUDGET_REACHED` (cloche, notification), reporté la nuit.
- Pas d'avis de confirmation de désabonnement : la page affichée suffit.
- Pour nommer une personne, prénom et initiale seulement (aucun cas prévu).

### 7.7 Écrans et pages budgétées

Écrans : `app/admin/communications/page.tsx` (refonte), `app/profile/notifications/page.tsx` (nouveau sujet), une page
publique de désabonnement. **Aucune page budgétée.**

Tests à réécrire : `tests/parcours/dette-interface-lot7.test.ts:458-481` verrouille l'absence d'envoi (« Brouillon
enregistré : l'envoi immédiat est désactivé »).

### 7.8 Prestataires

| Canal | Prestataire | Coût |
|---|---|---|
| SMS | **MTarget** (`lib/sms/mtarget-http.adapter.ts`), compte actuel payé par toi, en attendant la bascule vers le compte du client par variables d'environnement | coût par SMS **non écrit dans le dépôt** ; la clé morte dit « SMS 8 / 15 / 7 » sans unité |
| Email | **Resend** (`lib/email/resend-http.adapter.ts`) | aucun coût écrit dans le dépôt ; les offres publiques ont un palier gratuit limité par jour et par mois, à vérifier avant un envoi de masse |
| Notification du téléphone | Web Push avec clés VAPID | gratuit |
| WhatsApp | aucun | hors V1 |

### 7.9 Taille et découpage

Gros, en deux : **13f-1** (envoi par Event Village) et **13f-2** (après le lancement).

### 7.10 Questions au client

Questions 28 à 32.

### 7.11 Idées d'expérience, par valeur

1. **Aperçu et compteur en direct.** Le SMS tel qu'il arrivera, avec « 1 SMS · 132/160 » en temps réel. Si un caractère
   ferait passer à deux SMS, il est surligné. Le coût estimé s'affiche : « ≈ 1 240 personnes · ≈ … F ».
2. **« M'envoyer un essai »** avant tout envoi, sur son propre téléphone et son email.
3. **Segments prêts à l'emploi** : « Clients de Dakar qui ont acheté un billet ces 90 derniers jours », « Partenaires
   validés sans événement ce mois-ci », avec le nombre de personnes visible avant de choisir.

---

## 8. Lot 13g — Administration et finance

### 8.1 Ce que demande le cahier, et les renvois

- §127 : vue globale. §128 : utilisateurs. §130 : services (billets). §131 : finance « transactions ; frais ; revenus ;
  commissions ; retraits ; remboursements ».
- §134 : journal « utilisateur ; rôle ; date ; heure ; action ; objet ; ancienne valeur ; nouvelle valeur ; statut ».
- §142 : données financières jusqu'au « revenu final ».
- §161 : finance « volume ; frais ; revenu brut ; revenu net ; commissions ; retraits ».
- §163 : tableau de bord global.
- §76 : hors plateforme. §83 et §105 : retraits « Mobile Money ; banque ».

| Renvoi | État sur `e916d008c` | Preuve |
|---|---|---|
| R65 | **absent** | aucune route admin ne liste `withdrawals` ni `referral_commissions` ; seuls existent « Dû par compte », les créances, les remboursements à verser et « Versements à reprendre » (`cashouts_to_resume`, `M/20261109000007_lot9bis_versements.sql:86-112`, qui exclut les retraits ECHOUE) |
| R64 | **partiel** | libellés français (`lib/labels/audit.ts:8-85`) ; restent : 100 lignes sans pagination (`app/api/admin/audit/route.ts:26-28`), filtre par rôle jamais envoyé par la page (`app/admin/audit/page.tsx:71-73`), valeurs en JSON brut (`:243-269`), **aucune colonne statut** (`M/0001:665-678`), `withdrawal_request` n'écrit rien au journal |
| R68 | **partiel** | menu admin corrigé (`components/layout/admin-nav.ts:59`, `:80`) ; `app/profile/page.tsx:171-172`, `:209-226` propose encore « Espace partenaire » et « Contrôle des billets » à tout admin ; **aucune recherche de billet** (pas de route `app/api/admin/tickets`) |
| R99 | **partiel** | PIN exigé à l'ouverture, rapport retrouvable ; la route `/api/admin/shifts/audit` a été **retirée** (`lib/admin/permissions.ts:24-25`) ; il reste un compteur dans « À faire aujourd'hui » (`M/20261118000001_f3b_todo.sql:75-78`) |
| R89 | **corrigé en grande partie** | verrou serveur de 10 échecs en 15 minutes (`lib/auth/login-guard.ts:1-20`) ; un code de connexion part encore vers un numéro sans compte, borné par les quotas |
| R101 | **corrigé en grande partie** | saisie manuelle (`app/partner/scan/page.tsx:425-448`), reçu SMS au guichet |

### 8.2 Ce qui existe

**Écran `app/admin/finance/page.tsx`**
- Gagné, dû aux partenaires et aux parrains, retirable, créances, versements à reprendre, remboursements à verser.
- Liste paginée des paiements, avec « Pour Event Village », qui correspond au revenu final.

**Fonctions** :
- `finance_admin_earned` et `finance_admin_payments` : `M/20261130000008_l12a_releves.sql:16-108`, `:112-196` ;
- `finance_admin_summary`, `_debts`, `_refunds_to_pay`, `_owed`, `_waiting` : `M/20261117000003_f3a_synthese.sql:155-575` ;
- `admin_todo` : `M/20261118000001:18-112`.

**Retrait bancaire**
- Réglage `finance.withdrawal_bank_enabled`, désactivé.
- La base enregistre un retrait BANK en attente, sans versement (`M/20261109000006_lot9bis_argent.sql:678-683`, `:736-738`).
- Aucun écran ne saisit des coordonnées, aucun écran ne traite le retrait.

**Règles d'un nouvel écran admin**
- Page sous `app/admin/` : le layout l'enveloppe dans `AdminStepUpGate`.
- Route avec `verifyAdminAuth(req, { requiredPermission })` (`lib/admin/admin-auth.ts:70-236`).
- Réutiliser les droits existants `payments.read`, `refunds.manage`, `statistics.read` (`lib/admin/permissions.ts:5-30`).
- Inscrire l'écran dans `tests/helpers/design-files.ts` et `e2e/support/responsive-pages.ts`.

### 8.3 Ce qui manque

**13g-1**
- Liste de **tous les retraits** (organisatrices et parrains), avec filtres de statut, compte, opérateur et période, et le
  détail du versement.
- Liste de **toutes les commissions** (partagée avec 13d : 13g-1 donne la vue argent, 13d la vue parrainage).
- **Recherche d'un billet** par numéro, téléphone ou nom, avec un lien vers le pilotage.
- **Journal paginé**, filtré par date, personne et rôle, avec des valeurs lisibles.

**13g-2**
- Retraits bancaires : coordonnées, file d'attente, « marquer versé » ou « refuser ».
- Écarts de caisse consolidés.
- Liste des comptes paginée et filtrée sur `user_roles` (`GET /api/admin/users`, `route.ts:84-113`, sans pagination,
  filtre `users.role`).
- Tableau de bord global (§163) ; finance dans le temps avec le montant des retraits (§161).
- Fiche d'un paiement en cascade (§142). Les champs sont déjà rendus par `finance_admin_payments` mais pas affichés.
- Export finance. Encaissements hors plateforme visibles.
- Raccourcis du profil admin (R68) ; entrée de menu pour `/admin/venues`.

### 8.4 Migrations probables

**13g-1** : lectures nouvelles `finance_admin_withdrawals`, `finance_admin_commissions`, `admin_ticket_search` (avec trace
dans le journal à chaque recherche) et `admin_audit_list` (pagination). **Aucune recopie nécessaire** : ne pas toucher
`finance_admin_earned` ni `finance_admin_payments`, bloquées par `cv12a-3`.

**13g-2**
- Recopie de `withdrawal_request` (`M/20261109000006_lot9bis_argent.sql:649-765`, gelé) pour les coordonnées bancaires.
  Fonctions nouvelles `withdrawal_bank_decide` et `withdrawal_bank_mark_paid` : elles **écrivent `withdrawals` et le grand
  livre**, donc 13-0 est obligatoire.
- Colonne `status` dans `audit_logs`.
- Lecture consolidée des caisses.

### 8.5 Argent et sécurité

- 13g-1 est en lecture d'argent, mais il expose des données personnelles : téléphone d'un acheteur, numéro de retrait.
  Chaque recherche doit être tracée.
- 13g-2 écrit de l'argent (banque) : contre-vérification lourde.

### 8.6 Avis à prévoir

- Les retraits bancaires réutilisent `WITHDRAWAL_REQUESTED`, `WITHDRAWAL_PAID` et `WITHDRAWAL_REJECTED` (étapes
  importantes, 4 canaux). Variante banque de `WITHDRAWAL_REQUESTED`, qui part la nuit (sécurité) :
  `Event Village : retrait de 9 999 999 F CFA vers votre banque enregistré. Pas vous ? Ouvrez l'aide : https://app.eventvillage.sn/aide`
  (132, GSM-7, un segment).
- Côté administration : le SMS regroupé « argent à vérifier » du lot avis ajoute « retraits banque à traiter ».
- La recherche de billet n'envoie rien.

### 8.7 Écrans et pages budgétées

Pages admin et `components/layout/admin-nav.ts`, chargé à la demande (`AppLayout.tsx:159-164`). Les listes de menus
figées sont à mettre à jour : `tests/schema/f3b-ecrans.test.ts:96-140`, `f3d-ecrans.test.ts`,
`tests/parcours/notif-interface.test.ts:958`. **Aucune page budgétée.**

### 8.8 Prestataires

Banque : versement à la main par Event Village, ou par SamirPay si son offre le permet. **Non vérifié** : aucun document
du dépôt ne le dit.

### 8.9 Taille et découpage

Gros, en deux : **13g-1** avant le lancement, **13g-2** après.

### 8.10 Questions au client

Questions 33 à 35.

### 8.11 Idées d'expérience, par valeur

1. **Un seul champ de recherche** pour le numéro de billet, le téléphone ou le nom. Le résultat en une ligne : statut,
   événement, porte, dernier passage, avec « Renvoyer le billet » et « Ouvrir le pilotage ».
2. **Filtres enregistrés en un geste**, par exemple « Retraits en échec », « Commissions gelées », avec un export en
   classeur grâce au générateur du 12e.
3. **Fiche d'un paiement en cascade** : payé, frais de l'opérateur, organisatrice, Event Village, parrain N1, parrain N2,
   reste. Chaque marche est cliquable.

---

## 9. Dépendances et parallélisme : le détail

### 9.1 Avec les lots en cours

| Lot en cours | Ce qu'il touche | Effet sur le lot 13 |
|---|---|---|
| Avis phase 2 (**fusionné** dans `e916d008c`) | catalogue des avis (`lib/notifications/catalog.ts`, types `REFERRAL_*`, `PAYMENT_NOT_COMPLETED`), environ 95 fichiers de `app/` pour des textes, `notification_daily_checks` et `notification_outbox_claim` recopiées, `tests/audit/cvavis2-3-statique.test.ts` | tous les lots partent de `e916d008c` ou d'un `main` plus récent ; S2 et S3 imposent 13-0 ; les nouveaux types s'ajoutent à la suite du catalogue |
| 12e-1, statistiques des commandes (`lot12e/statistiques`, `20270105000001`) | `order_stats_*`, `lib/orders/xlsx-writer.ts`, `stats-workbook.ts`, `components/orders/stats/*`, `app/partner/stats/page.tsx` (lien) | 13d et 13g réutilisent la période et le classeur, donc **après sa fusion** ; ne pas refaire de statistiques des commandes ; `app/partner/stats/page.tsx` touché par 12e, à ne pas toucher par 13a |
| Next 16 (`deps/next16`) | `package.json`, verrou, `next.config.mjs`, `tsconfig.json`, configuration eslint, `scripts/app-build-manifest.mjs` (mesure des budgets) | aucun lot 13 ne touche ces fichiers ; ne pas ajouter de dépendance (13f : aucune bibliothèque nécessaire) ; la mesure des budgets de 13b et 13e se fait **après** sa fusion |

### 9.2 Entre les lots 13

| Ressource partagée | Lots | Conséquence |
|---|---|---|
| `calculate_referral_commissions` | 13c-1 seul (13a et 13b passent par la branche ELSE sans recopie) | aucun conflit |
| `finance_compute`, `fin_payment_sale_credit` | 13b seul | aucun conflit |
| `finance_setting_set`, `fin_setting_valid`, `platform_settings_defaults` | 13a, 13b, 13f, si chacun ajoute des réglages | **conseil : aucun lot 13 ne les recopie**, chacun garde ses paramètres dans sa table ; sinon un seul lot à la fois, le suivant repartant de sa recopie |
| `partner_register_finalize`, `app/api/partner/register/route.ts`, `app/partner/register/page.tsx` | 13c-1, 13e-1 | **en série** : 13c-1, puis 13e-1, qui part de la recopie de 13c-1 |
| `lib/payments/payment.service.ts`, `confirmation.service.ts`, `app/api/payments/create/route.ts` | 13a, 13b | **en série** : 13a, puis 13b |
| `app/admin/referral/page.tsx`, `app/api/admin/users/route.ts` (statut) | 13c-2, 13d | **en série** : 13c-2, puis 13d |
| `app/wallet/page.tsx`, `app/api/referrals/my-stats/route.ts` | 13c-1, 13d | en série, déjà dans l'ordre |
| `components/layout/admin-nav.ts` et ses listes figées dans trois tests | 13a-2, 13b, 13d, 13g | une ligne chacun ; conflits de texte simples, en parallèle possible avec reprise de `main` |
| `components/layout/AppLayout.tsx` (coquille, **6 budgets**) | 13e-1 seul | aucun conflit ; mesurer |
| Accueil, Explorer (budgets) | 13b ; 13e-2 si recherche de prestataires | jamais ensemble |
| Fiche (budget, marge 7 727 octets) | 13e-2 (lien « Organisateur ») ; 13b si badge sur la fiche | jamais ensemble |
| `lib/admin/admin.service.ts` (`moderateContent`) | 13f-1, 13b (contrôle du contenu de la mise en avant) | réutiliser la fonction refaite par 13f-1, ou faire 13b après 13f-1 |
| Catalogue des avis et registre | tous | ajouts en fin de fichier ; conflits de texte simples |

---

## 10. Hors du découpage (aucun lot désigné dans le dépôt)

| Sujet | Cahier | État | Avis |
|---|---|---|---|
| Free Money, Wizall, Kpay, carte | §1, §38, §77 | absents (`lib/samirpay/types.ts:7-8`) | dépend de ce que SamirPay propose ; **après** le lancement |
| Hors plateforme Wave, Orange Money ou autre au guichet billetterie | §76 | espèces seules (`M/20261115000003_finition1_controle.sql:391`) ; les tables acceptent les quatre moyens | dans 13g-2, si le client le veut (question 34) |
| API pour des partenaires externes | §144 | aucune (clé, webhook sortant) ; seulement le webhook entrant SamirPay | **après** |
| WhatsApp | §22, §124 | hors V1 (R82) | — |
| Application native | §188 | application web installable | — |
| Statistiques du client | §157 | absentes | après, petit lot sur le portefeuille et Mes billets ; Mes billets est **budgété** |

---

## 11. Questions au client, regroupées et numérotées

**Question 0, pour Fallou (pas pour le client).** Peut-on ajouter une borne de fin aux six tests d'audit listés en 1.1,
sans changer ce qu'ils vérifient ? *Recommandation : oui, en un petit lot 13-0 isolé.* Sans cela, aucun lot qui touche
l'argent ou les réglages ne peut passer.

### Abonnements et essai (13a)

1. **Quand l'essai gratuit se termine sans abonnement, que perd la partenaire ?** *Recommandation : rien d'essentiel. Elle
   garde son compte, sa page de base et la vente de billets, de tables, de salles et de repas, comme le prévoit le cahier.
   Elle perd seulement les avantages de l'offre : plus de photos, vidéos, statistiques détaillées, visibilité.*
2. **Que contient exactement chaque offre ?** Le cahier dit « photos limitées », « catalogue avancé », « statistiques
   avancées », sans chiffres. *Recommandation : un tableau chiffré à valider, par exemple Starter 5 photos, Business 20
   photos et 2 vidéos avec les statistiques par jour, Premium sans limite avec une mise en avant de 3 jours par mois.*
3. **Le trimestre coûte exactement trois mois (7 500 F = 3 × 2 500 F) : faut-il une remise ?** *Recommandation : garder
   les prix du cahier au lancement ; l'intérêt du trimestre est de payer une seule fois.*
4. **Renouvellement : la partenaire paie elle-même à chaque échéance, avec des rappels 7 jours et 3 jours avant. Est-ce
   acceptable ?** *Recommandation : oui. Le prélèvement automatique n'est pas prévu par notre façon de payer aujourd'hui.*
5. **Offre « Founders » : qui y a droit, et qui décide ?** *Recommandation : Event Village la donne à la main au moment de
   la validation, jusqu'à une date limite que vous fixez.*
6. **Si une partenaire paie pendant son essai, garde-t-elle les jours d'essai restants ?** *Recommandation : oui, l'offre
   payée commence à la fin de l'essai. Aujourd'hui, elle les perd.*
7. **Une offre payée peut-elle être remboursée en cours de route ?** *Recommandation : non. L'offre va jusqu'à son terme ;
   seul un double paiement est remboursé.*
8. **Quand commence l'essai ?** *Recommandation : comme aujourd'hui, à la première visite de l'espace pro après la
   validation du dossier.*

### Mise en avant payante (13b)

9. **Prix et durées ?** *Recommandation : trois forfaits (3, 7 et 14 jours), dont vous fixez les prix depuis
   l'administration.*
10. **Combien de places payantes sur l'accueil, et mélangées avec votre sélection « À la une » ?** *Recommandation : au
    plus deux places payantes dans la rangée, toujours marquées « Sponsorisé ».*
11. **Event Village accepte-t-il la demande avant le paiement ?** *Recommandation : oui. La partenaire demande, vous
    acceptez, elle paie, la mise en avant commence. Ainsi, jamais de remboursement pour un refus.*
12. **L'offre Premium inclut-elle une mise en avant ?** *Recommandation : oui, une de 3 jours par mois (voir la question 2).*
13. **Seulement les événements, ou aussi les salles et les restaurants ?** *Recommandation : les événements d'abord.*

### Parrainage (13c et 13d)

14. **Un même achat peut-il rapporter à la fois au parrain de l'acheteur et au parrain de l'organisatrice ?**
    *Recommandation : oui, les deux, le total restant toujours sous ce que gagne Event Village sur cet achat.*
15. **Sur un abonnement ou une mise en avant payés par une prestataire parrainée, quel taux s'applique ?** Le cahier
    applique le taux client dans son exemple d'abonnement, mais sa grille donne 7 % pour une prestataire.
    *Recommandation : le taux prestataire (7 %, ou 10 % si le parrain est Ambassadeur), car c'est une dépense de la
    prestataire.*
16. **Une personne invitée comme cliente qui ouvre plus tard un espace pro : son parrain gagne-t-il aussi sur ses
    ventes ?** *Recommandation : non. La nature de l'invitation, au moment de l'inscription, décide ; le cahier dit que la
    nature du lien est conservée. C'est simple et évite les abus.*
17. **L'exemple de l'annexe C donne 3 % au deuxième niveau pour un Ambassadeur sur un billet, alors que la grille donne
    2 %.** *Recommandation : garder la grille, déjà décidée (2 % partout, 3 % seulement d'un Ambassadeur vers une
    prestataire), et corriger l'annexe C du cahier.*
18. **Des conditions personnelles données à un parrain s'appliquent-elles seulement à ses nouveaux filleuls ?**
    *Recommandation : oui, comme pour le passage en Ambassadeur. Jamais sur les commissions déjà gagnées.*
19. **Quand le statut d'Ambassadeur prend fin, les filleuls déjà inscrits gardent-ils leurs conditions ?**
    *Recommandation : oui, jusqu'à la fin de leur durée.*
20. **Qui peut annuler une commission pour fraude, et le parrain est-il prévenu ?** *Recommandation : le superadministrateur
    seul, avec un motif obligatoire. Le parrain est prévenu et peut contester depuis la page Aide.*
21. **Comment calculer le rendement du parrainage ?** *Recommandation : « pour 1 F versé aux parrains, combien Event Village
    a gagné grâce à leurs filleuls », mois par mois.*
22. **Un parrain voit-il qui sont ses filleuls ?** *Recommandation : prénom et initiale seulement, avec ce que chacun a
    rapporté, jamais le numéro.*
22 bis. **Le code de parrainage reprend les six derniers chiffres du téléphone du parrain : faut-il le changer ?**
    *Recommandation : oui, pour les nouveaux codes, un code sans lien avec le numéro. Les anciens liens continuent de
    marcher.*

### Un compte, plusieurs services (13e)

23. **Pendant l'examen du dossier d'une cliente qui devient partenaire, garde-t-elle ses billets et ses achats ?**
    *Recommandation : oui. Tout son côté client reste ouvert ; seul l'espace pro attend la validation.*
24. **Quand Event Village suspend une partenaire, bloque-t-on tout le compte ou seulement l'espace pro ?** *Recommandation :
    seulement l'espace pro (ventes, retraits de l'organisatrice), sauf fraude, où l'administration suspend le compte
    entier.*
25. **Que montre la page publique d'une partenaire ?** *Recommandation : nom commercial, logo, ville, présentation,
    activités, événements à venir, salles et établissements. Le téléphone professionnel seulement si elle coche
    « l'afficher ». Jamais son nom légal ni son adresse personnelle.*
26. **Les vidéos de la page pro : des liens (par exemple YouTube) ou des fichiers déposés ?** *Recommandation : des liens.
    Rien à stocker, aucun coût, réservés aux offres Business et Premium.*
27. **Faut-il chercher des prestataires dans Explorer dès maintenant ?** *Recommandation : après le lancement.*

### Campagnes (13f)

28. **Qui envoie des campagnes : seulement Event Village, ou aussi les partenaires, en payant ?** *Recommandation : Event
    Village seul au début ; les campagnes payantes des partenaires plus tard.*
29. **À quelles heures une campagne peut-elle partir ?** *Recommandation : de 9 h à 20 h seulement, plus strict que la règle
    de nuit des autres messages.*
30. **Les clients reçoivent-ils les campagnes par défaut, ou doivent-ils accepter ?** *Recommandation : accord demandé à
    l'inscription (case non cochée) pour les SMS publicitaires ; la cloche et l'email par défaut, avec un désabonnement en
    un clic. À faire confirmer par un juriste (loi sénégalaise sur les données personnelles).*
31. **Combien de SMS de campagne au plus par jour ?** *Recommandation : un plafond séparé (par exemple 500 par jour), pour ne
    jamais priver de SMS les billets et les rappels.*
32. **Pièces jointes : quoi exactement ?** *Recommandation : une image par campagne (email et cloche), pas de fichier.*

### Administration et finance (13g)

33. **Faut-il proposer les retraits vers une banque dès l'ouverture ?** *Recommandation : non. Wave et Orange Money
    seulement au lancement ; la banque quand le volume le justifie.*
34. **Les ventes au guichet payées par Wave ou Orange Money directement à l'organisatrice doivent-elles être notées ?**
    *Recommandation : oui, après le lancement. Aujourd'hui, le guichet ne note que les espèces ; les tables acceptent déjà
    les autres moyens.*
35. **Qui, chez Event Village, peut retrouver un billet à partir du téléphone d'une cliente ?** *Recommandation : les
    administrateurs qui ont déjà le droit de consulter les paiements, chaque recherche étant notée dans le journal.*

---

## Annexe — Mesure des SMS proposés

Mesure faite avec `smsSegments` et `smsVar` de `lib/notifications/sms-format.ts`, recopiés dans un dossier temporaire et
exécutés par Node, sans dépendance.

Valeurs au pire cas :
- montant « 9 999 999 F CFA » ;
- date « 31/12 » ;
- offre « Business » ;
- titre « Grande soirée « Ndekk » – la nuit des étoiles du Sénégal édition spéciale », tronqué à 30 signes par `smsVar`,
  qui donne `Grande soirée " Ndekk " - l...`.

| SMS | Codage | Caractères | Segments |
|---|---|---|---|
| 13a fin d'essai dans 7 jours | GSM-7 | 154 | 1 |
| 13a essai terminé | GSM-7 | 148 | 1 |
| 13a offre qui finit dans 3 jours | GSM-7 | 148 | 1 |
| 13a offre terminée | GSM-7 | 143 | 1 |
| 13b mise en avant remboursée | GSM-7 | 150 | 1 |
| 13c statut Ambassadeur (« vous voilà », pas « vous êtes ») | GSM-7 | 122 | 1 |
| 13c conditions changées | GSM-7 | 136 | 1 |
| 13c fin du statut Ambassadeur | GSM-7 | 137 | 1 |
| 13d commission annulée | GSM-7 | 130 | 1 |
| 13g retrait vers la banque | GSM-7 | 132 | 1 |

La première version du SMS Ambassadeur (« vous êtes maintenant Ambassadeur ») était en UCS-2, sur deux segments, à cause
du « ê ». Elle a été réécrite.
