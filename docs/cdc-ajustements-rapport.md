# Lot « Ajustements du cahier des charges » — rapport (décisions de Fallou du 05/12, branche cdc/ajustements)

**1. Abonnement facultatif** : réglage `subscription_required` coupé par défaut, interrupteur avec motif et journal sur /admin/abonnements. Coupé : rien n'est bloqué, les limites ne s'appliquent pas (une limite sans abonnement exigé n'aurait pas de sens), rappels et bandeau parlent des avantages ; activé : le 13a-1 tel quel (blocage lu en base). **2.** Starter, Business, Premium sans limite (historique écrit, photos et vidéos non touchées). **3. Founders** : 90 jours au plus pour un essai ou une période offerte (base, route et écran, message clair) ; les essais déjà accordés restent tels quels.
**4. Ambassadeurs (annexe C)** : niveau 2 d'un billet à 3 % quand le parrain direct de l'acheteur est Ambassadeur (`referral_config.rate_n2_ticket`). Les filleuls d'un parrain client restent sur l'annexe A. Rien n'est recalculé : le taux s'applique au paiement confirmé après la migration.

| Cas (statut du parrain direct) | Niveau 1 | Niveau 2 avant → après |
|---|---|---|
| Ambassadeur, billet d'un client | 7 % | 2 % → **3 %** |
| Ambassadeur, abonnement et autres services (annexe B) | 7 % | 2 % → 2 % |
| Ambassadeur vers prestataire | 10 % | 3 % → 3 % |
| Client standard (annexe A) | 5 % | 2 % → 2 % |

Limites : le taux suit le parrain direct, figé à l'inscription. Un Ambassadeur placé au niveau 2 derrière un parrain standard touche donc 2 %, et un client devenu Ambassadeur garde les taux standard pour ses filleuls déjà inscrits.
**5. Synthèse du client** (profil, lecture seule, une requête) : dépenses du mois et de l'année, sorties, commissions gagnées et disponibles ; si la lecture échoue, rien ne s'affiche. **6. Acompte fixe** : en francs entiers, plus grand que 0, jamais avec un pourcentage. Un montant au moins égal au total vaut paiement entier. **7. Guichet** : Wave et Orange Money directs, comptés sous leur moyen (tableau de bord, export, clôture) ; la caisse ne compte que les espèces. **8.** Aucun mot technique à l'écran.
**Tests** : tests/parcours/cdc-ajustements.test.ts (A à G : deux positions du réglage, 90 jours, 3 % au centime et au grand livre, rejeu, acompte fixe avec paiement, solde, annulation et remboursement, guichet, synthèse) ; tests/schema/migration-lcdc-rejouable.test.ts. Tests modifiés (signalés) : l13a1-abonnements et cv13a1-attaques activent le réglage pendant leur passage ; notif-modeles reçoit 4 SMS doux.
**Registres** :
- recopies : subscription_state (×2) et subscription_trial_days dans 20270210000001_lcdc_abonnement_facultatif.sql ; calculate_referral_commissions (×2) dans 20270210000002_lcdc_ambassadeur.sql ; order_venue_menu dans 20270210000003_lcdc_acompte_fixe.sql ; counter_sale dans 20270210000004_lcdc_guichet_wave_om.sql ;
- REDEFINITIONS_ARGENT : admin_subscription_grant, calculate_referral_commissions, order_venue_menu, counter_sale ;
- écritures d'argent : subscription_plans_unlimited (subscription_plans), admin_subscription_grant (partner_subscriptions), calculate_referral_commissions (referral_commissions), counter_sale (payments).
**Migrations à appliquer, dans l'ordre** : 20270210000001_lcdc_abonnement_facultatif, 20270210000002_lcdc_ambassadeur, 20270210000003_lcdc_acompte_fixe, 20270210000004_lcdc_guichet_wave_om, 20270210000005_lcdc_activite_client (CLI 3.4.0, § 3 septies). Appliquez-les avant de déployer le code. Manifeste : à compléter au commit de fusion.
**Runs** : rapide — à venir ; complet — à venir. Budgets JS jamais relevés ; mesure mobile — à venir.
**3 idées** : (1) un aperçu « avec l'offre Business vous auriez… » sur Mon abonnement ; (2) le détail Wave et Orange Money par contrôleur à la clôture de caisse ; (3) une courbe des dépenses mois par mois dans la synthèse du client.
