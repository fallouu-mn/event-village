# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-notifications — Supervision des notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-notifications (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f2e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f2e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f2e83]:
          - paragraph [ref=f2e84]: Finances
          - generic [ref=f2e85]:
            - link "Finance" [ref=f2e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f2e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f2e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f2e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f2e104]:
          - paragraph [ref=f2e105]: Engagement
          - generic [ref=f2e106]:
            - link "Parrainage" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f2e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e129]:
          - paragraph [ref=f2e130]: Système
          - generic [ref=f2e131]:
            - link "Réglages" [ref=f2e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f2e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f2e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f2e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e173]: ES
          - generic [ref=f2e174]:
            - generic [ref=f2e175]: Elhadji SuperAdmin
            - generic [ref=f2e176]: Super-administrateur
        - generic [ref=f2e177]:
          - button "Se déconnecter" [ref=f2e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e183] [cursor=pointer]':
            - generic [ref=f2e184]: "Mode d'affichage :"
            - generic [ref=f2e185]: passer en mode clair
    - generic [ref=f2e191]:
      - banner [ref=f2e192]:
        - generic [ref=f2e193]:
          - link "Rechercher un événement…" [ref=f2e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e200]:
            - button "Notifications, 65 non lues" [ref=f2e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f2e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e209]: ES
      - main [ref=f2e211]:
        - generic [ref=f2e213]:
          - generic [ref=f2e216]:
            - heading "Notifications" [level=1] [ref=f2e217]
            - paragraph [ref=f2e218]: "Supervision des envois : application, SMS, email et notifications push. Chiffres arrêtés à l’heure de Dakar."
          - region [ref=f2e219]:
            - heading "Compteurs" [level=2] [ref=f2e220]
            - generic [ref=f2e221]:
              - generic [ref=f2e226]:
                - paragraph [ref=f2e227]: SMS aujourd'hui
                - paragraph [ref=f2e228]: "265"
                - paragraph [ref=f2e229]: Tous les SMS du jour, indispensables, optionnels et codes de connexion.
              - generic [ref=f2e235]:
                - paragraph [ref=f2e236]: SMS optionnels aujourd'hui
                - paragraph [ref=f2e237]: "17"
                - paragraph [ref=f2e238]: "Plafond : 20 000 par jour, alerte à 16 000."
              - generic [ref=f2e246]:
                - paragraph [ref=f2e247]: SMS ce mois-ci
                - paragraph [ref=f2e248]: "265"
                - paragraph [ref=f2e249]: En décembre 2026, dont 4 codes de connexion et 1 à l’issue incertaine (peut-être facturé)
          - region [ref=f2e250]:
            - heading "Envois" [level=2] [ref=f2e251]
            - tablist "Filtrer par statut" [ref=f2e254]:
              - tab "Toutes" [selected] [ref=f2e255] [cursor=pointer]
              - tab "En attente , 1965" [ref=f2e257] [cursor=pointer]:
                - generic [ref=f2e258]: En attente
                - generic [ref=f2e259]:
                  - generic [ref=f2e260]: ","
                  - text: "1965"
              - tab "En cours d'envoi , 0" [ref=f2e261] [cursor=pointer]:
                - generic [ref=f2e262]: En cours d'envoi
                - generic [ref=f2e263]:
                  - generic [ref=f2e264]: ","
                  - text: "0"
              - tab "Envoyée , 665" [ref=f2e265] [cursor=pointer]:
                - generic [ref=f2e266]: Envoyée
                - generic [ref=f2e267]:
                  - generic [ref=f2e268]: ","
                  - text: "665"
              - tab "En échec , 1" [ref=f2e269] [cursor=pointer]:
                - generic [ref=f2e270]: En échec
                - generic [ref=f2e271]:
                  - generic [ref=f2e272]: ","
                  - text: "1"
              - tab "Non envoyée , 1497" [ref=f2e273] [cursor=pointer]:
                - generic [ref=f2e274]: Non envoyée
                - generic [ref=f2e275]:
                  - generic [ref=f2e276]: ","
                  - text: "1497"
              - tab "Annulée , 9" [ref=f2e277] [cursor=pointer]:
                - generic [ref=f2e278]: Annulée
                - generic [ref=f2e279]:
                  - generic [ref=f2e280]: ","
                  - text: "9"
              - tab "Incertaine , 1" [ref=f2e281] [cursor=pointer]:
                - generic [ref=f2e282]: Incertaine
                - generic [ref=f2e283]:
                  - generic [ref=f2e284]: ","
                  - text: "1"
            - search [ref=f2e285]:
              - generic [ref=f2e286]:
                - generic [ref=f2e287]: Rechercher
                - searchbox "Rechercher" [ref=f2e289]
              - generic [ref=f2e290]:
                - generic [ref=f2e291]: Canal
                - combobox "Canal" [ref=f2e294] [cursor=pointer]:
                  - option "Tous les canaux" [selected]
                  - option "Application"
                  - option "SMS"
                  - option "Email"
                  - option "Notification du téléphone"
              - generic [ref=f2e295]:
                - generic [ref=f2e296]: Type
                - combobox "Type" [ref=f2e299] [cursor=pointer]:
                  - option "Tous les types" [selected]
                  - option "Abonnement activé"
                  - option "Absence à une réservation de table"
                  - option "Absence d’un client à décider"
                  - option "Acompte de table non payé à temps"
                  - option "Adresse email ajoutée au compte"
                  - option "Adresse email validée par un autre compte"
                  - option "Affectation de contrôle"
                  - option "Affectation de contrôle retirée"
                  - option "Bienvenue à l’entrée"
                  - option "Bienvenue après l’inscription"
                  - option "Billet ou invitation annulé"
                  - option "Billet reçu"
                  - option "Billet transféré"
                  - option "Billet transféré annulé (détenteur)"
                  - option "Billets gratuits confirmés"
                  - option "Caisse encore ouverte à la fin"
                  - option "Caisse fermée par un tiers"
                  - option "Caisse validée"
                  - option "Campagne d’Event Village"
                  - option "Campagne d’un organisateur"
                  - option "Catégorie complète"
                  - option "Client absent à la livraison"
                  - option "Client qui confirme sa venue"
                  - option "Client toujours absent"
                  - option "Code administrateur"
                  - option "Code au nouveau numéro d’un administrateur"
                  - option "Code d'inscription"
                  - option "Code de changement de numéro"
                  - option "Code de confirmation de retrait"
                  - option "Code de connexion"
                  - option "Code de connexion (authentification)"
                  - option "Code de réinitialisation du mot de passe"
                  - option "Code de remise bloqué"
                  - option "Code de remise d’une commande"
                  - option "Code de secours utilisé (alerte)"
                  - option "Code de suppression de compte"
                  - 'option "Codes d’inscription : part du jour atteinte"'
                  - option "Commande à retirer"
                  - option "Commande acceptée"
                  - option "Commande annulée"
                  - option "Commande annulée (établissement)"
                  - option "Commande en préparation"
                  - option "Commande en route"
                  - option "Commande non retirée"
                  - option "Commande prête"
                  - option "Commande prête à livrer"
                  - option "Commande programmée à préparer"
                  - option "Commande programmée bientôt"
                  - option "Commande reçue"
                  - option "Commande remise"
                  - option "Commande remise par le livreur"
                  - option "Commande sans réponse"
                  - option "Commandes prévues pendant une fermeture"
                  - option "Commissions de parrainage de la veille"
                  - option "Commissions de parrainage disponibles"
                  - option "Compte de contrôle activé"
                  - option "Compte partenaire réactivé"
                  - option "Compte partenaire suspendu"
                  - option "Compte partenaire validé"
                  - option "Compte réactivé"
                  - option "Compte supprimé par l’équipe (avis avant l’effacement)"
                  - option "Compte suspendu"
                  - option "Confirmation d’achat"
                  - option "Contenu signalé"
                  - option "Contrôle annulé"
                  - option "Contrôle modifié"
                  - option "Contrôleur devenu administrateur"
                  - option "Créance sur un compte"
                  - option "Décision après une absence"
                  - option "Décision après une absence (établissement)"
                  - option "Décision sur un établissement"
                  - option "Décision sur une salle"
                  - option "Délai de paiement d’une réservation de salle dépassé"
                  - option "Demande de retrait enregistrée"
                  - option "Demande de table à accepter"
                  - option "Demande de table envoyée"
                  - option "Demande de table refusée"
                  - option "Demande de table sans réponse"
                  - option "Demande partenaire refusée"
                  - option "Dossier complété envoyé"
                  - option "Dossier partenaire complété"
                  - option "Droits d’administration modifiés"
                  - option "Droits d’un administrateur modifiés (super-administrateurs)"
                  - option "Écart de caisse"
                  - option "Entrée validée"
                  - option "Erreur en production"
                  - option "Espèces marquées rendues par l’administration"
                  - option "Essai gratuit terminé"
                  - option "Essais de connexion échoués"
                  - option "Établissement à valider"
                  - option "Événement à valider"
                  - option "Événement annulé"
                  - option "Événement annulé par l'administration"
                  - option "Événement annulé par l'organisateur"
                  - option "Événement clos par l'administration"
                  - option "Événement complet"
                  - option "Événement de nouveau en ligne (porteurs)"
                  - option "Événement envoyé en validation"
                  - option "Événement modifié"
                  - option "Événement modifié après validation"
                  - option "Événement non validé"
                  - option "Événement publié par l'administration"
                  - option "Événement publié par l’organisateur"
                  - option "Événement réactivé"
                  - option "Événement suspendu"
                  - option "Événement suspendu (porteurs)"
                  - option "Événement suspendu clos (porteurs)"
                  - option "Événement terminé"
                  - option "Événement validé"
                  - 'option "Favori : c’est demain"'
                  - 'option "Favori : peu de places"'
                  - option "Fin d’offre proche"
                  - option "Fin de l’essai gratuit proche"
                  - option "Fin de la pause des commandes"
                  - option "Fin de mise en avant proche"
                  - option "Inscription partenaire reçue"
                  - option "Invitation à contrôler l’entrée"
                  - option "Invitation à donner un avis"
                  - option "Invitation à livrer"
                  - option "Invitation d'un contrôleur"
                  - option "Invitation de contrôleur acceptée"
                  - option "Invitation de contrôleur refusée"
                  - option "Invitation de contrôleur sans réponse"
                  - option "Invitation reçue"
                  - option "Lien d'activation d'un compte"
                  - option "Lien de vérification de l'adresse email"
                  - option "Livraison annulée"
                  - option "Livraison confiée"
                  - option "Livreur devant chez vous"
                  - option "Livreur sans réponse"
                  - option "Merci du lendemain"
                  - option "Mise en avant décidée"
                  - option "Mise en avant terminée"
                  - option "Mot de passe modifié"
                  - option "Notification d'essai"
                  - option "Notification en échec"
                  - option "Nouveau filleul"
                  - option "Nouveau super-administrateur (alerte)"
                  - option "Nouvelle candidature partenaire"
                  - option "Nouvelle commande"
                  - option "Nouvelle commande à accepter"
                  - option "Nouvelle réservation de salle"
                  - option "Nouvelle réservation de table"
                  - option "Numéro d’un administrateur confirmé (nouveau numéro)"
                  - option "Numéro d’un administrateur remplacé (ancien numéro)"
                  - option "Numéro de téléphone modifié"
                  - option "Offre terminée"
                  - option "Paiement confirmé"
                  - option "Paiement de commande remboursé"
                  - option "Paiement de salle remboursé"
                  - option "Paiement de table remboursé"
                  - option "Paiement en double remboursé"
                  - option "Paiement non abouti"
                  - option "Période d'essai activée"
                  - option "Pic d’erreurs en production"
                  - option "Places de table à envoyer"
                  - option "Plafond de SMS atteint"
                  - option "Poste du contrôleur modifié"
                  - option "Premier billet vendu"
                  - option "Prestataire invité validé"
                  - option "Problème signalé par un client"
                  - option "Problème signalé sur une commande"
                  - option "Produit à vérifier"
                  - option "Produit vérifié"
                  - option "Produits déjà en vente à vérifier"
                  - option "Quota de SMS hors codes atteint"
                  - option "Rappel avant le début"
                  - option "Rappel de contrôle la veille"
                  - option "Rappel de réservation de table"
                  - option "Rappel du solde d’une réservation de salle"
                  - option "Rappel la veille"
                  - option "Rappel la veille d’une réservation de salle"
                  - option "Rappels de demain au-delà du budget SMS"
                  - option "Rapport de clôture prêt"
                  - option "Recettes d’une réservation de salle disponibles"
                  - option "Recettes disponibles"
                  - option "Reçu de vente au guichet"
                  - option "Refus en série à une porte"
                  - option "Remboursement à reprendre"
                  - option "Remboursement d’un paiement"
                  - option "Remboursement d’une réservation de salle versé"
                  - option "Remboursement d’une table versé"
                  - option "Remboursement de commande versé"
                  - option "Remboursement demandé"
                  - option "Remboursement non versé depuis 10 jours"
                  - option "Remboursement retardé"
                  - option "Remboursement versé"
                  - option "Remboursements de l'annulation en attente"
                  - option "Remboursements de l'annulation terminés"
                  - option "Remboursements demandés par des clients"
                  - option "Réponse à votre avis"
                  - option "Réponse d’un livreur"
                  - option "Réservation de salle annulée"
                  - option "Réservation de salle annulée (salle)"
                  - option "Réservation de salle confirmée"
                  - option "Réservation de salle demandée"
                  - option "Réservation de table annulée"
                  - option "Réservation de table annulée (établissement)"
                  - option "Réservation de table confirmée"
                  - option "Résumé du matin"
                  - option "Retiré d’une équipe de livraison"
                  - option "Retrait en vérification"
                  - option "Retrait refusé"
                  - option "Retrait refusé par l'opérateur ou constaté non versé"
                  - option "Retrait retardé"
                  - option "Retrait versé"
                  - option "Salle à valider"
                  - option "Salle validée modifiée"
                  - option "Signalement reçu"
                  - option "Signalement traité"
                  - 'option "SMS : argent à vérifier"'
                  - 'option "SMS : produit vérifié"'
                  - 'option "SMS : remboursement de commande à reprendre"'
                  - 'option "SMS aux administrateurs : à valider"'
                  - 'option "SMS groupé : signalements à traiter"'
                  - option "SMS optionnels à 80 % du plafond"
                  - option "Solde d’une réservation de salle payé"
                  - option "Soumission retirée par l’organisateur"
                  - option "Suspension ou reprise d’un contrôle"
                  - option "Table d’un événement réservée"
                  - option "Table d’un événement vendue"
                  - option "Tables modifiées après validation"
                  - option "Transfert accepté"
                  - option "Transfert annulé"
                  - 'option "Transfert annulé : numéro du destinataire changé"'
                  - option "Transfert annulé par un remboursement"
                  - option "Transfert expiré"
                  - option "Transfert refusé"
                  - option "Ventes groupées par SMS"
                  - option "Versement à reprendre"
                  - option "Versement incertain"
                  - option "Volume de SMS indispensables élevé"
              - generic [ref=f2e300]:
                - generic [ref=f2e301]:
                  - generic [ref=f2e302]: Du
                  - textbox "Du" [ref=f2e304]
                - generic [ref=f2e305]:
                  - generic [ref=f2e306]: Au
                  - textbox "Au" [ref=f2e308]
            - tabpanel "Toutes" [ref=f2e309]:
              - generic [ref=f2e310]:
                - region "Notifications de la boîte d’envoi" [ref=f2e312]:
                  - table [ref=f2e313]:
                    - caption [ref=f2e314]: Notifications de la boîte d’envoi
                    - rowgroup [ref=f2e315]:
                      - row [ref=f2e316]:
                        - columnheader "Date" [ref=f2e317]
                        - columnheader "Type" [ref=f2e318]
                        - columnheader "Canal" [ref=f2e319]
                        - columnheader "Destinataire" [ref=f2e320]
                        - columnheader "Statut" [ref=f2e321]
                        - columnheader "Motif" [ref=f2e322]
                        - columnheader "Détail" [ref=f2e323]
                    - rowgroup [ref=f2e324]:
                      - row [ref=f2e325]:
                        - cell [ref=f2e326]:
                          - time [ref=f2e327]: mer. 16 déc. 2026 à 14:52
                        - cell "Nouveau filleul" [ref=f2e328]
                        - cell "Notification du téléphone" [ref=f2e331]
                        - cell "Fatou M." [ref=f2e332]
                        - cell "En attente" [ref=f2e333]
                        - cell "—" [ref=f2e337]
                        - cell [ref=f2e338]:
                          - 'link "Voir le détail : Nouveau filleul, mer. 16 déc. 2026 à 14:52" [ref=f2e339] [cursor=pointer]':
                            - /url: /admin/notifications/cc02682f-787d-40d3-8fca-3d422a7292b2
                            - generic [ref=f2e340]: Voir
                      - row [ref=f2e344]:
                        - cell [ref=f2e345]:
                          - time [ref=f2e346]: mer. 16 déc. 2026 à 14:52
                        - cell "Nouveau filleul" [ref=f2e347]
                        - cell "Application" [ref=f2e350]
                        - cell "Fatou M." [ref=f2e351]
                        - cell "En attente" [ref=f2e352]
                        - cell "—" [ref=f2e356]
                        - cell [ref=f2e357]:
                          - 'link "Voir le détail : Nouveau filleul, mer. 16 déc. 2026 à 14:52" [ref=f2e358] [cursor=pointer]':
                            - /url: /admin/notifications/09ece8e8-a896-4d17-926d-1af103a8ce19
                            - generic [ref=f2e359]: Voir
                      - row [ref=f2e363]:
                        - cell [ref=f2e364]:
                          - time [ref=f2e365]: mer. 16 déc. 2026 à 14:52
                        - cell "Nouveau filleul" [ref=f2e366]
                        - cell "Application" [ref=f2e369]
                        - cell "Fatou M." [ref=f2e370]
                        - cell "En attente" [ref=f2e371]
                        - cell "—" [ref=f2e375]
                        - cell [ref=f2e376]:
                          - 'link "Voir le détail : Nouveau filleul, mer. 16 déc. 2026 à 14:52" [ref=f2e377] [cursor=pointer]':
                            - /url: /admin/notifications/08d9c98d-5a78-476c-bd3f-69fecd49213d
                            - generic [ref=f2e378]: Voir
                      - row [ref=f2e382]:
                        - cell [ref=f2e383]:
                          - time [ref=f2e384]: mer. 16 déc. 2026 à 14:52
                        - cell "Nouveau filleul" [ref=f2e385]
                        - cell "Notification du téléphone" [ref=f2e388]
                        - cell "Fatou M." [ref=f2e389]
                        - cell "En attente" [ref=f2e390]
                        - cell "—" [ref=f2e394]
                        - cell [ref=f2e395]:
                          - 'link "Voir le détail : Nouveau filleul, mer. 16 déc. 2026 à 14:52" [ref=f2e396] [cursor=pointer]':
                            - /url: /admin/notifications/0708c822-e8af-4e6c-87ca-5ba66b8bea6b
                            - generic [ref=f2e397]: Voir
                      - row [ref=f2e401]:
                        - cell [ref=f2e402]:
                          - time [ref=f2e403]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e404]
                        - cell "SMS" [ref=f2e407]
                        - cell "Mariama N." [ref=f2e408]
                        - cell "En attente" [ref=f2e409]
                        - cell "—" [ref=f2e413]
                        - cell [ref=f2e414]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e415] [cursor=pointer]':
                            - /url: /admin/notifications/f8fe40f7-6fab-48ec-9ab4-7f0c94fe8391
                            - generic [ref=f2e416]: Voir
                      - row [ref=f2e420]:
                        - cell [ref=f2e421]:
                          - time [ref=f2e422]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e423]
                        - cell "Notification du téléphone" [ref=f2e426]
                        - cell "Awa S." [ref=f2e427]
                        - cell "En attente" [ref=f2e428]
                        - cell "—" [ref=f2e432]
                        - cell [ref=f2e433]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e434] [cursor=pointer]':
                            - /url: /admin/notifications/f3cfe899-5e0d-45e1-817f-fce81072a57e
                            - generic [ref=f2e435]: Voir
                      - row [ref=f2e439]:
                        - cell [ref=f2e440]:
                          - time [ref=f2e441]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e442]
                        - cell "Email" [ref=f2e445]
                        - cell "Mariama N." [ref=f2e446]
                        - cell "Non envoyée" [ref=f2e447]
                        - cell "Adresse email non vérifiée" [ref=f2e451]
                        - cell [ref=f2e452]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e453] [cursor=pointer]':
                            - /url: /admin/notifications/eea2b732-331f-4b00-9b35-22cce4951161
                            - generic [ref=f2e454]: Voir
                      - row [ref=f2e458]:
                        - cell [ref=f2e459]:
                          - time [ref=f2e460]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e461]
                        - cell "Email" [ref=f2e464]
                        - cell "Mariama N." [ref=f2e465]
                        - cell "Non envoyée" [ref=f2e466]
                        - cell "Adresse email non vérifiée" [ref=f2e470]
                        - cell [ref=f2e471]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e472] [cursor=pointer]':
                            - /url: /admin/notifications/e8f17899-4ed1-46f3-8e58-6932d10d88cc
                            - generic [ref=f2e473]: Voir
                      - row [ref=f2e477]:
                        - cell [ref=f2e478]:
                          - time [ref=f2e479]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e480]
                        - cell "Application" [ref=f2e483]
                        - cell "Mariama N." [ref=f2e484]
                        - cell "En attente" [ref=f2e485]
                        - cell "—" [ref=f2e489]
                        - cell [ref=f2e490]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e491] [cursor=pointer]':
                            - /url: /admin/notifications/bdde3ae7-fbe6-40f7-b764-b4f624855d23
                            - generic [ref=f2e492]: Voir
                      - row [ref=f2e496]:
                        - cell [ref=f2e497]:
                          - time [ref=f2e498]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e499]
                        - cell "SMS" [ref=f2e502]
                        - cell "Awa S." [ref=f2e503]
                        - cell "En attente" [ref=f2e504]
                        - cell "—" [ref=f2e508]
                        - cell [ref=f2e509]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e510] [cursor=pointer]':
                            - /url: /admin/notifications/bcc1e1ff-6b80-462a-8130-c5f6a6d463fd
                            - generic [ref=f2e511]: Voir
                      - row [ref=f2e515]:
                        - cell [ref=f2e516]:
                          - time [ref=f2e517]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e518]
                        - cell "SMS" [ref=f2e521]
                        - cell "Awa S." [ref=f2e522]
                        - cell "En attente" [ref=f2e523]
                        - cell "—" [ref=f2e527]
                        - cell [ref=f2e528]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e529] [cursor=pointer]':
                            - /url: /admin/notifications/bb6d49cc-b68d-4261-b248-0bffc79f07b4
                            - generic [ref=f2e530]: Voir
                      - row [ref=f2e534]:
                        - cell [ref=f2e535]:
                          - time [ref=f2e536]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e537]
                        - cell "Notification du téléphone" [ref=f2e540]
                        - cell "Awa S." [ref=f2e541]
                        - cell "En attente" [ref=f2e542]
                        - cell "—" [ref=f2e546]
                        - cell [ref=f2e547]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e548] [cursor=pointer]':
                            - /url: /admin/notifications/b2b9edfa-4a4d-45fa-9b0a-b045c9739ca7
                            - generic [ref=f2e549]: Voir
                      - row [ref=f2e553]:
                        - cell [ref=f2e554]:
                          - time [ref=f2e555]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e556]
                        - cell "Email" [ref=f2e559]
                        - cell "Mariama N." [ref=f2e560]
                        - cell "Non envoyée" [ref=f2e561]
                        - cell "Adresse email non vérifiée" [ref=f2e565]
                        - cell [ref=f2e566]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e567] [cursor=pointer]':
                            - /url: /admin/notifications/aef2e0ce-43b6-4450-a2d6-9821ce57a59d
                            - generic [ref=f2e568]: Voir
                      - row [ref=f2e572]:
                        - cell [ref=f2e573]:
                          - time [ref=f2e574]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e575]
                        - cell "Application" [ref=f2e578]
                        - cell "Awa S." [ref=f2e579]
                        - cell "En attente" [ref=f2e580]
                        - cell "—" [ref=f2e584]
                        - cell [ref=f2e585]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e586] [cursor=pointer]':
                            - /url: /admin/notifications/ab646840-f334-41d3-b19e-535714bfaca8
                            - generic [ref=f2e587]: Voir
                      - row [ref=f2e591]:
                        - cell [ref=f2e592]:
                          - time [ref=f2e593]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e594]
                        - cell "SMS" [ref=f2e597]
                        - cell "Mariama N." [ref=f2e598]
                        - cell "En attente" [ref=f2e599]
                        - cell "—" [ref=f2e603]
                        - cell [ref=f2e604]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e605] [cursor=pointer]':
                            - /url: /admin/notifications/9e04f2b0-394b-408b-a717-dc3690777afa
                            - generic [ref=f2e606]: Voir
                      - row [ref=f2e610]:
                        - cell [ref=f2e611]:
                          - time [ref=f2e612]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e613]
                        - cell "Notification du téléphone" [ref=f2e616]
                        - cell "Awa S." [ref=f2e617]
                        - cell "En attente" [ref=f2e618]
                        - cell "—" [ref=f2e622]
                        - cell [ref=f2e623]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e624] [cursor=pointer]':
                            - /url: /admin/notifications/8a599437-6676-47df-a87b-f9a218d2caf2
                            - generic [ref=f2e625]: Voir
                      - row [ref=f2e629]:
                        - cell [ref=f2e630]:
                          - time [ref=f2e631]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e632]
                        - cell "Email" [ref=f2e635]
                        - cell "Awa S." [ref=f2e636]
                        - cell "Non envoyée" [ref=f2e637]
                        - cell "Adresse email non vérifiée" [ref=f2e641]
                        - cell [ref=f2e642]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e643] [cursor=pointer]':
                            - /url: /admin/notifications/61b5dd37-d3f5-4b90-80b1-5706a2eb6d29
                            - generic [ref=f2e644]: Voir
                      - row [ref=f2e648]:
                        - cell [ref=f2e649]:
                          - time [ref=f2e650]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e651]
                        - cell "Application" [ref=f2e654]
                        - cell "Awa S." [ref=f2e655]
                        - cell "En attente" [ref=f2e656]
                        - cell "—" [ref=f2e660]
                        - cell [ref=f2e661]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e662] [cursor=pointer]':
                            - /url: /admin/notifications/56fc13e0-aa40-4f6e-9b0f-3f045cc9e23f
                            - generic [ref=f2e663]: Voir
                      - row [ref=f2e667]:
                        - cell [ref=f2e668]:
                          - time [ref=f2e669]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée (établissement)" [ref=f2e670]
                        - cell "Notification du téléphone" [ref=f2e673]
                        - cell "Mariama N." [ref=f2e674]
                        - cell "En attente" [ref=f2e675]
                        - cell "—" [ref=f2e679]
                        - cell [ref=f2e680]:
                          - 'link "Voir le détail : Commande annulée (établissement), mer. 16 déc. 2026 à 14:52" [ref=f2e681] [cursor=pointer]':
                            - /url: /admin/notifications/4b89e26a-f03f-4a00-8bf1-4009170e9bf7
                            - generic [ref=f2e682]: Voir
                      - row [ref=f2e686]:
                        - cell [ref=f2e687]:
                          - time [ref=f2e688]: mer. 16 déc. 2026 à 14:52
                        - cell "Commande annulée" [ref=f2e689]
                        - cell "Email" [ref=f2e692]
                        - cell "Awa S." [ref=f2e693]
                        - cell "Non envoyée" [ref=f2e694]
                        - cell "Adresse email non vérifiée" [ref=f2e698]
                        - cell [ref=f2e699]:
                          - 'link "Voir le détail : Commande annulée, mer. 16 déc. 2026 à 14:52" [ref=f2e700] [cursor=pointer]':
                            - /url: /admin/notifications/451eeb8f-ab6a-4e04-8f04-ff4b39b74311
                            - generic [ref=f2e701]: Voir
                - navigation "Pages des notifications" [ref=f2e705]:
                  - button "Précédent" [disabled] [ref=f2e706]
                  - paragraph [ref=f2e711]:
                    - text: Page 1 sur 207
                    - generic [ref=f2e712]: · 4 138 résultats
                  - button "Suivant" [ref=f2e713] [cursor=pointer]
          - region [ref=f2e718]:
            - generic [ref=f2e719]:
              - heading "Par jour et par canal" [level=2] [ref=f2e720]
              - paragraph [ref=f2e721]: 14 derniers jours, heure de Dakar.
            - region "Notifications par jour et par canal" [ref=f2e723]:
              - table [ref=f2e724]:
                - caption [ref=f2e725]: Notifications par jour et par canal
                - rowgroup [ref=f2e726]:
                  - row [ref=f2e727]:
                    - columnheader "Jour" [ref=f2e728]
                    - columnheader "Canal" [ref=f2e729]
                    - columnheader "Envoyées" [ref=f2e730]
                    - columnheader "En échec" [ref=f2e731]
                    - columnheader "Non envoyées" [ref=f2e732]
                    - columnheader "Incertaines" [ref=f2e733]
                    - columnheader "Annulées" [ref=f2e734]
                - rowgroup [ref=f2e735]:
                  - row [ref=f2e736]:
                    - cell "16 déc. 2026" [ref=f2e737]
                    - cell "Email" [ref=f2e738]
                    - cell "0" [ref=f2e739]
                    - cell "0" [ref=f2e740]
                    - cell "1 079" [ref=f2e741]
                    - cell "0" [ref=f2e742]
                    - cell "0" [ref=f2e743]
                  - row [ref=f2e744]:
                    - cell "16 déc. 2026" [ref=f2e745]
                    - cell "Application" [ref=f2e746]
                    - cell "401" [ref=f2e747]
                    - cell "0" [ref=f2e748]
                    - cell "0" [ref=f2e749]
                    - cell "0" [ref=f2e750]
                    - cell "3" [ref=f2e751]
                  - row [ref=f2e752]:
                    - cell "16 déc. 2026" [ref=f2e753]
                    - cell "Notification du téléphone" [ref=f2e754]
                    - cell "0" [ref=f2e755]
                    - cell "0" [ref=f2e756]
                    - cell "401" [ref=f2e757]
                    - cell "0" [ref=f2e758]
                    - cell "3" [ref=f2e759]
                  - row [ref=f2e760]:
                    - cell "16 déc. 2026" [ref=f2e761]
                    - cell "SMS" [ref=f2e762]
                    - cell "264" [ref=f2e763]
                    - cell "1" [ref=f2e764]
                    - cell "0" [ref=f2e765]
                    - cell "1" [ref=f2e766]
                    - cell "3" [ref=f2e767]
  - alert [ref=f2e768]
```

# Test source

```ts
  39  | ];
  40  | 
  41  | interface Size { width: number; height: number; paysage?: boolean }
  42  | 
  43  | function sizesFor(p: ResponsivePage, theme: ThemeKey): Size[] {
  44  |     const base: Size[] = RESPONSIVE_WIDTHS
  45  |         .filter((w) => theme === 'clair' || RESPONSIVE_CAPTURE_WIDTHS.includes(w.width))
  46  |         .map((w) => ({ width: w.width, height: w.height }));
  47  |     const land: Size[] = p.paysage ? RESPONSIVE_LANDSCAPE.map((w) => ({ width: w.width, height: w.height, paysage: true })) : [];
  48  |     return [...base, ...land];
  49  | }
  50  | 
  51  | /** Page stable : polices chargées, réseau au repos (plafond 3 s, noté sinon), deux images d'affichage. */
  52  | async function settle(page: Page, notes: string[], at: string): Promise<void> {
  53  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  54  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => { notes.push(`${at} : réseau jamais au repos en 3 s (attente plafonnée)`); });
  55  |     await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), undefined, { timeout: 5_000 })
  56  |         .catch(() => { notes.push(`${at} : images encore en chargement après 5 s`); });
  57  |     await page.evaluate(() => new Promise<void>((resolve) => { requestAnimationFrame(() => requestAnimationFrame(() => resolve())); }));
  58  | }
  59  | 
  60  | interface ResponsiveRecord {
  61  |     page: string;
  62  |     titre: string;
  63  |     groupe: string;
  64  |     role: CaptureRole;
  65  |     theme: ThemeKey;
  66  |     url: string | null;
  67  |     sizes: Array<{ size: string; blocking: string[]; warnings: string[]; capture: string | null }>;
  68  |     notes: string[];
  69  |     error: string | null;
  70  | }
  71  | 
  72  | for (const theme of THEMES) {
  73  |     const roles = Array.from(new Set(RESPONSIVE_PAGES.map((p) => p.role)));
  74  |     for (const role of roles) {
  75  |         test.describe(`${theme.key} · ${role}`, () => {
  76  |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  77  |             for (const p of RESPONSIVE_PAGES.filter((x) => x.role === role)) {
  78  |                 test(`${p.id} — ${p.titre}`, async ({ page, context, guard, servicesLock }) => {
  79  |                     test.setTimeout(240_000);
  80  |                     const record: ResponsiveRecord = { page: p.id, titre: p.titre, groupe: p.groupe, role, theme: theme.key, url: null, sizes: [], notes: [], error: null };
  81  |                     try {
  82  |                         // Lot 10b (lot 11b : salles et tables) : verrou des services avant tout chargement (attente ajoutée au délai du test)
  83  |                         await servicesLock.enter(p.services ? 'services' : 'autres');
  84  |                         if (servicesLock.waitedMs >= 1_000) record.notes.push(`attente du verrou des services : ${Math.round(servicesLock.waitedMs / 1000)} s`);
  85  |                         if (p.services) {
  86  |                             record.notes.push('page des services : interrupteurs features.halls_enabled et features.tables_enabled ouverts le temps du test (e2e/support/services-switch.ts)');
  87  |                             await keepHomeOutOfServicesWindow(page);
  88  |                         }
  89  |                         const demo: DemoIds | null = p.needsIds ? readDemoIds() : null;
  90  |                         record.url = p.path(demo);
  91  |                         guard.configure({ allowFailures: p.allowFailures ?? [], ignoreConsoleErrors: false });
  92  |                         if (p.fakeCamera) await context.addInitScript(installFakeCamera, { mode: fakeScanMode() });
  93  |                         // Lot stabilité (contrôle durable) : erreur d'hydratation de React (n° 418, 423, 425, « did not match ») =
  94  |                         // page en échec, avec son nom et la largeur (les autres erreurs de la page restent notées)
  95  |                         const hydration = watchHydration(page);
  96  |                         let hydrationSeen = 0;
  97  |                         // Sonde de diagnostic (e2e/support/hydration.ts) : endroit de l'écart, imprimé au journal en cas d'erreur
  98  |                         await installHydrationProbe(context);
  99  |                         for (const size of sizesFor(p, theme.key)) {
  100 |                             const at = size.paysage ? `${size.width}×${size.height} px (paysage)` : `${size.width} px`;
  101 |                             await page.setViewportSize({ width: size.width, height: size.height });
  102 |                             const response = await page.goto(record.url, { waitUntil: 'load' });
  103 |                             if (p.expectStatus !== undefined) expect(response?.status(), `statut HTTP de ${record.url}`).toBe(p.expectStatus);
  104 |                             if (p.ready) await p.ready(page);
  105 |                             else await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  106 |                             if (p.actions) await p.actions(page);
  107 |                             await settle(page, record.notes, at);
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH, references: p.references });
  109 |                             const blocking = checks.blocking.map((b) => (size.paysage ? b.replace(`${size.width} px`, at) : b));
  110 |                             // Finition 5 (point 1) : thème demandé vraiment affiché (classe dark et fond lus sur la page), bloquant
  111 |                             const themeIssue = themeProblem(await readTheme(page), theme.key, at);
  112 |                             if (themeIssue) blocking.push(themeIssue);
  113 |                             for (const h of hydration.since(hydrationSeen)) blocking.push(`erreur d'hydratation sur ${p.id} à ${at} : ${h}`);
  114 |                             if (hydration.since(hydrationSeen).length > 0) console.log(`[hydratation] sonde · ${p.id} · ${theme.key} · ${at}
  115 | ${formatProbe(await readProbe(page))}`);
  116 |                             hydrationSeen = hydration.mark();
  117 |                             let capture: string | null = null;
  118 |                             if (size.paysage || RESPONSIVE_CAPTURE_WIDTHS.includes(size.width)) {
  119 |                                 fs.mkdirSync(SHOTS, { recursive: true });
  120 |                                 capture = `${p.id}__${size.paysage ? `${size.width}x${size.height}` : size.width}__${theme.key}.jpg`;
  121 |                                 await page.screenshot({ path: path.join(SHOTS, capture), type: 'jpeg', quality: 80, animations: 'disabled', caret: 'hide', scale: 'css' });
  122 |                             }
  123 |                             record.sizes.push({ size: at, blocking, warnings: checks.warnings, capture });
  124 |                         }
  125 |                         // Erreur d'hydratation arrivée après le relevé de la dernière largeur : rattachée à celle-ci
  126 |                         const late = hydration.since(hydrationSeen);
  127 |                         const last = record.sizes[record.sizes.length - 1];
  128 |                         if (last) for (const h of late) last.blocking.push(`erreur d'hydratation sur ${p.id} (après le relevé de ${last.size}) : ${h}`);
  129 |                     } catch (err) {
  130 |                         record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  131 |                         throw err;
  132 |                     } finally {
  133 |                         // Erreurs de la page (console, requêtes) : notées, déjà bloquantes dans les captures
  134 |                         record.notes.push(...guard.blockingIssues().map((i) => `erreur de la page : ${i}`));
  135 |                         fs.mkdirSync(RESULTS, { recursive: true });
  136 |                         fs.writeFileSync(path.join(RESULTS, `${p.id}__${theme.key}.json`), `${JSON.stringify(record, null, 1)}\n`, 'utf8');
  137 |                     }
  138 |                     const blocking = record.sizes.flatMap((s) => s.blocking);
> 139 |                     expect(blocking, `contrôles responsive de ${p.id} (${theme.key})`).toEqual([]);
      |                                                                                        ^ Error: contrôles responsive de adm-notifications (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```