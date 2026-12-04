# État des lieux : cahier des charges V3.0 face au code

Relevé en lecture seule le 04/12/2026 sur `origin/main` `73d0b945f` (lot 13b compris). Référence : `docs/cdc/cahier-des-charges-v3.md`.
Aucun code modifié, aucun run, aucun appel au projet Supabase. Je me suis appuyé sur les états des lieux `etat/lot12` et
`etat/lot13` et sur les rapports de lots, et j'ai vérifié chaque point par une recherche dans le code. `M/` = `supabase/migrations/`.
Statuts : **Fait**, **Partiel**, **Absent**, **Prévu** (13e, 13f-1, 12e-2, 13g-1), **Écarté** (écarté volontairement),
**Après** (après le lancement). Les salles, les tables (restaurant et événement) et les commandes sont construites mais **fermées
par interrupteur** (`features.*_enabled` à `false`, `M/20261122000001`, `M/20261201000001` ; aucune migration ne les ouvre).

## 1. Tableau par section

| § | Exigence | Statut | Preuve | Ce qui manque |
|---|---|---|---|---|
| 1, 6, 183 | Un compte → plusieurs services (cliente qui ouvre un espace pro) | Prévu | `lib/auth/roles.ts`, 13e | — |
| 7-12 | Rôles client, partenaire, admin, contrôleur, super-admin, droits par fonction | Fait | `lib/admin/permissions.ts` | — |
| 13, 97, ann. G | Ambassadeur = client avec `referral_status` | Fait | `app/admin/users/page.tsx` | — |
| 14, 151, 153 | Inscription prénom, nom, téléphone, OTP, mot de passe ; OTP des opérations sensibles | Fait | `app/register/page.tsx`, `app/api/admin/step-up/` | e-mail facultatif (voir § 4) |
| 15 | Profil : photo, nom, téléphone, e-mail, préférences | Fait | `app/api/account/avatar/route.ts`, `app/profile/` | — |
| 16 | Recherche événement, salle, table, ville | Fait | `app/explore/page.tsx`, `app/halls/`, `app/tables/` | — |
| 16 | Recherche par produit ou par plat | Prévu | 12e-2 | — |
| 16-17 | Recherche et découverte des prestataires (page publique) | Prévu | 13e | — |
| 17 | Événements populaires et proches, restaurants, salles | Fait | `app/_accueil/HomeNearby.tsx` | — |
| 17 | Plats du jour sur l'accueil | Prévu | 12e-2 | — |
| 18-21 | Mes billets, mes commandes, mes réservations, paiements, commissions | Fait | `app/tickets/`, `app/orders/`, `app/profile/payments`, `app/wallet/` | — |
| 22, 70 | Avis : SMS, e-mail, cloche, push | Fait | `lib/notifications/dispatcher.ts` | WhatsApp : Écarté |
| 24 | Validation des partenaires : en attente, validé, refusé, suspendu | Fait | `M/0001_initial_schema.sql:39-44` | — |
| 25, ann. D | Essai de 60 jours, Founders jusqu'à 90 | Fait | `docs/lot13a1-rapport.md:3` | — |
| 26, 110 | Starter, Business et Premium, au mois ou au trimestre, aux prix du cahier | Fait | `M/20270125000001_l13a1_offres.sql` | — |
| 27-28 | Vidéos sur la page pro ; photos limitées selon l'offre | Absent | aucune colonne vidéo | vidéos et limite de photos par offre |
| 28 | Page professionnelle publique | Prévu | 13e | — |
| 29 | Tableau de bord du partenaire (ventes, revenus, abonnement) | Fait | `app/partner/dashboard/`, `app/partner/stats/` | — |
| 30-33 | Création d'un événement, programme, informations pratiques (accès, parking, règles) | Fait | `lib/events/event-detail.server.ts:121-272` | — |
| 31 | Statuts Brouillon → Terminé (+ Annulé) | Fait | `M/0001_initial_schema.sql:59-66` | — |
| 35-40 | Catégories de billets, vente, frais de 5 %, QR unique, scanner valide/déjà utilisé | Fait | `M/0012_platform_financial_settings.sql:13`, `app/controller/scanner/` | — |
| 41, 82, 103 | Annulation et remboursement avec régularisation des commissions | Fait | `M/20261101000006_lot3_commissions.sql:189-203` | — |
| 42-48 | Salles : recherche, calendrier, acompte (% ou fixe), solde, moratoire, annulation | Fait (fermé) | `M/20261122000002`, `app/api/cron/moratoriums/` | ouverture de l'interrupteur |
| 49-55 | Tables restaurant et événement, statuts, acompte, paiement hors plateforme | Fait (fermé) | lots 11a-11c, `M/20261123000106_l11a_annulation.sql` | ouverture de l'interrupteur |
| 56-64, 67-68 | Catalogue, plat du jour en portions, panier, paiement entier, livraison, retrait | Fait (fermé) | `docs/lot12a-rapport.md:80-164` | ouverture de l'interrupteur |
| 65 | Acompte d'une commande en montant fixe | Partiel | `order_deposit_percent` 10-90 % | montant fixe |
| 66, 69 | Paiement à la remise, commande sur place (table) | Fait (fermé) | `docs/lot12a-rapport.md:62,105` | — |
| 71 | Produits réglementés : exposés, jamais vendus en ligne | Fait | `app/api/admin/products/[id]/regulation/` | — |
| 73, 159 | Statistiques des commandes | Fait | lot 12e-1 | — |
| 75-79 | Frais d'agrégateur réglables par moyen (Wave, OM 1,5 %), revenu net | Fait | `M/20261101000002_lot3_reglages.sql:64-65` | — |
| 76 | Hors plateforme Wave ou OM direct au guichet billetterie | Partiel | espèces seules au guichet | Wave et OM directs |
| 83, 105, 118 | Retraits Mobile Money, 1 %, 5 000 F au moins | Fait | `M/20261101000002:69-70` | banque : Après (13g-2) |
| 84 | Rapprochement des paiements | Partiel | `app/api/admin/finance/reconciliation/`, `app/api/cron/payments-reconcile/` | fiche d'un paiement en cascade (§ 142) : Après (13g-2) |
| 86-91, 88 | Deux liens « Inviter un client » / « Inviter un prestataire », N1 et N2 | Fait | `components/referral/ReferralInvite.tsx` (13c-1) | — |
| 92-97, ann. A | Grille 5/2, 7/2, 7/2, 10/3 sur le revenu net, durées 12-36 mois | Fait | `M/20261101000006:48-53` | — |
| 98 | Taux et durées par client, datés et historisés | Après | 13c-2 | — |
| 102 | Commission en attente puis disponible (7 jours) | Fait | `M/20261101000002:72` | — |
| 104 | Auto-parrainage et comptes liés refusés | Partiel | 13c-1 `private.referral_links` | comptes multiples (3e numéro), annulation pour fraude : Après (13d) |
| 101 | Rétrofacturation (« chargeback ») | Absent | — | SamirPay ne transmet pas ce signal (non vérifié) |
| 106, 119, 133, 162 | Historique complet, écran Clients/Ambassadeurs, ROI | Après | 13d ; « ROI » absent du code | — |
| 108, 111-114 | Accès gratuit à la billetterie, aux tables, aux salles et aux commandes au lancement | Partiel | `M/20270125000003_l13a1_blocage.sql` | blocage à la fin de l'essai (voir § 4) |
| 112-114 | Commission sur les services | Écarté | `halls.commission_rate` = 0, `orders.commission_rate` = 0 | décision : 0 % et frais de 5 % |
| 116 | Accueil et tête d'Explorer payants (mise en avant) | Fait | 13b, `app/partner/mise-en-avant/` | — |
| 116 | Notification ou campagne payante, contenu sponsorisé hors bandeau | Absent | — | rattaché à 13f-2 (Après) |
| 117, 120-126 | Animation de la plateforme | Partiel | voir § 2 | — |
| 127-130 | Back-office : comptes, partenaires, services, finance | Fait | `app/admin/` | — |
| 131-132, 134 | Listes des retraits et des commissions, recherche d'un billet, journal filtré | Prévu | 13g-1 ; journal : 100 dernières lignes (`app/api/admin/audit/route.ts:27-36`) | — |
| 142 | Détail d'un paiement (brut, frais, N1, N2, revenu final) | Partiel | calculé par `finance_admin_payments`, jamais affiché | Après (13g-2) |
| 144 | API pour des partenaires externes | Après | seul le webhook SamirPay entre | — |
| 154-156 | QR signé, données protégées, journal des actions sensibles | Fait | lots 1A-1C, 4, Légal B | — |
| 157 | Statistiques du client (dépenses, commissions dans le temps) | Absent | listes seules | petit écran de synthèse |
| 160 | Présence (entrés, absents) | Fait | `lib/partner/partner-dashboard.service.ts:201` | — |
| 161, 163 | Finance dans le temps, tableau de bord global à 9 blocs | Partiel | `app/admin/dashboard/`, `app/admin/finance/` | Après (13g-2) |
| 188 | Application mobile | Partiel | application web installable (`docs/installer-application.md`) | application de magasin : non prévue |
| 190 | Tests de charge | Absent | aucun outil de charge dans `package.json` ni `scripts/` | une passe de charge avant l'ouverture |
| 191 | Préproduction, surveillance des erreurs | Absent | un seul projet (event-village-dev), aucun outil de suivi d'erreurs | projet de préproduction, alertes d'erreurs |

## 2. Animation de la plateforme (§ 117, § 120-126, § 150)

Aujourd'hui, une campagne s'enregistre **en brouillon seulement**. Rien ne part (`app/api/admin/communications/route.ts:103,136`, décision 43 du lot 6).

| Point | Statut | Preuve et constat |
|---|---|---|
| Émetteurs internes | Partiel | « Event Village Info », « Event Village Sénégal », « Support officiel » (`app/admin/communications/page.tsx:37-41`). Il manque « Actualités » et « Promotion ». |
| Vers les clients, les partenaires ou les deux | Partiel | Clients, partenaires ou ambassadeurs (`route.ts:79-86`). On ne peut pas viser les deux ensemble. Seuls les comptes actifs qui ont donné leur accord sont retenus (Légal B). |
| Ciblage par ville | Absent | — |
| Ciblage par activité | Absent | Libellés « Restaurants » et « Organisateurs » écrits mais jamais proposés (`page.tsx:42-49`). |
| Ciblage par statut d'abonnement | Absent | — |
| Ciblage des ambassadeurs | Fait | `AMBASSADORS` (`route.ts:84`) |
| Canaux | Partiel | SMS et e-mail proposés (`page.tsx:52`), mais sans envoi. Notification du téléphone et cloche : absents pour les campagnes. WhatsApp : Écarté. |
| Pièces jointes | Absent | Prévu en 13f-2 (image jointe), donc Après. |
| Modération automatique avant envoi | Partiel | Liste de 12 mots (`lib/admin/admin.service.ts:272-287`). Les accents ne sont pas normalisés, les liens ne sont pas contrôlés et la liste n'est pas réglable. |
| Coût, tarif et marge par canal réglés par le super-admin | Absent | Seule une clé morte existe, `communication_tariffs` (`M/0007_superadmin_complete.sql:43`). Son écran a été retiré (`M/20261118000003_f3b_droits.sql:5`). 13f-2, donc Après. |
| Facturation des communications (§ 117) | Absent | Aucun paiement de type « communication », aucune campagne payée par un partenaire. 13f-2, donc Après. |
| Désabonnement en un clic, budget de SMS séparé, suivi par campagne, programmation | Absent | Le lien de désabonnement exige d'être connecté (`lib/notifications/email-layout.ts:18-46`). `scheduled_at` n'est jamais lu. |
| Un partenaire écrit à ses propres clients (§ 192 « communiquer ») | Absent | Rien ne le prévoit encore. |

Avec 13f-1 (Prévu), le module passerait à Fait pour : l'envoi réel, les émetteurs, les segments (ville, activité, abonnement,
ambassadeur), la modération, le désabonnement et le budget séparé. Les tarifs, les pièces jointes et la facturation restent en 13f-2.

## 3. Manques à faire avant le lancement, par importance

Estimations : petit (moins d'une demi-journée), moyen (1 à 2 jours), gros (plus).

**Argent et sécurité**
1. Appliquer sur Supabase les migrations de `main` qui ne le sont pas encore. Les rapports n'en signalent aucune d'appliquée depuis le lot 12b : 51 fichiers datés `20261222` et après. À vérifier par `migration list --remote` — **moyen** (opération soigneuse, dans l'ordre).
2. 13g-1 : liste de tous les retraits et de toutes les commissions, recherche d'un billet, journal paginé et filtré — **gros** (Prévu).
3. Passe de charge sur l'achat de billets et le scanner (§ 190) ; surveillance des erreurs et alertes (§ 191) — **moyen**.
4. Projet de préproduction distinct d'event-village-dev, pour répéter la mise en production (§ 191) — **moyen**.

**Ce que le client verra**
5. 13e : un compte pour plusieurs services, page publique du prestataire, recherche des prestataires ; y joindre les vidéos de la page pro (§ 27-28) — **gros** (Prévu, vidéos **moyen** en plus).
6. 12e-2 : plats du jour sur l'accueil, recherche par plat ou produit — **moyen** (Prévu).
7. 13f-1 : campagnes d'Event Village (voir § 2) — **gros** (Prévu).
8. Ouvrir les salles, les tables et les commandes : recette sur le projet, puis bascule des trois interrupteurs — **petit** (décision de Fallou).
9. Statistiques du client dans le portefeuille (§ 157) — **petit**.

**Le reste**
10. Acompte en montant fixe pour les commandes (§ 65) — **petit**.
11. Wave et Orange Money directs au guichet de la billetterie (§ 76) — **petit**.

**Lots proposés** : **L-ops** (1, 3, 4 : mise en production, charge, surveillance) ∥ **13g-1** (2) ; **13e** (5) ; **12e-2 + petits restes** (6, 9, 10, 11) ;
**13f-1** (7) ; **ouverture des services** (8), en dernier, après la recette.

## 4. Contradictions entre le cahier et ce qui est décidé ou construit (sans trancher)

1. **Abonnement obligatoire.** § 108 et § 111-114 : pas d'abonnement obligatoire au lancement. Construit (13a-1) : à la fin de l'essai, on ne peut plus publier d'événement, de salle, d'établissement ni de produit.
2. **Limites des offres.** Construit : Starter 3 événements en ligne et 30 produits, Business 10 et 150. Le cahier ne fixe aucune limite de ce genre ; il parle de « photos limitées » et de « vidéos » (§ 27).
3. **Founders.** Le cahier dit « jusqu'à 90 jours » (§ 25). Le rapport 13a-1 dit « 90 jours au moins pour une fondatrice ».
4. **Commission.** § 112-114 et annexe E : « commission » sur les tables, les salles et les commandes. Décision : 0 %, frais de service de 5 %.
5. **WhatsApp** est demandé aux § 22, 70, 117, 124, 144, 170 et 172. Décision : retiré.
6. **Retraits par banque** (§ 83, § 105) : reportés au lot 13g-2.
7. **Personnalisation par client** (§ 98) et **écran Clients/Ambassadeurs avec ROI** (§ 119, § 133) : le cahier les veut ; ils sont classés après le lancement (13c-2, 13d).
8. **Émetteurs** : le cahier cite « Actualités » et « Promotion » (§ 121) ; le code propose « Sénégal » et « Support officiel ».
9. **E-mail** : obligatoire à l'inscription selon le § 14, facultatif dans le code.
10. **Délai des commissions** : « 7 à 14 jours » (§ 102) ; réglé à 7 jours.
11. **Application mobile** (§ 188) : le code livre une application web installable.
12. **Annulation d'une mise en avant** : remboursement entier si l'événement est annulé, retiré ou commencé (décision du 04/12). Le cahier ne dit rien.
13. **Taux du parrainage d'un ambassadeur** : l'annexe C donne N2 = 3 % pour un ambassadeur sur un billet, alors que l'annexe A donne 2 % (filleul client). Le code suit l'annexe A.

## Résumé pour Fallou

- L'essentiel du cahier est construit : billets, scanner, argent, remboursements, parrainage à deux niveaux, abonnements, mise en avant.
- Les salles, les tables et les commandes sont prêtes, mais encore fermées : il faudra les ouvrir après un essai complet.
- Avant d'ouvrir au public, la priorité est d'installer toutes les dernières mises à jour sur la base, dans l'ordre.
- L'administration doit encore pouvoir lister tous les retraits et toutes les commissions, et retrouver un billet (prévu).
- Les messages d'Event Village vers les clients et les partenaires s'écrivent, mais ne partent pas encore (prévu).
- Il manque le ciblage par ville, par activité et par abonnement, ainsi que les pièces jointes.
- Le contrôle des mots interdits est faible ; les tarifs et la facturation des messages n'existent pas encore.
- La page publique de chaque prestataire et les plats du jour sur l'accueil sont prévus, pas encore faits.
- Rien n'a encore vérifié que le site tient face à beaucoup d'acheteurs en même temps. C'est à faire avant le lancement.
- À trancher : le blocage à la fin de l'essai contredit le cahier, qui dit « gratuit au lancement ». Même chose pour la durée « Founders ».
