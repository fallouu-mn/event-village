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
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-notifications à 768 px : exception sur /admin/notifications : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Comptes" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f2e69]:
          - paragraph [ref=f2e70]: Finances
          - link "Finance" [ref=f2e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f2e76]:
          - paragraph [ref=f2e77]: Engagement
          - generic [ref=f2e78]:
            - link "Parrainage" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f2e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e93]:
          - paragraph [ref=f2e94]: Système
          - generic [ref=f2e95]:
            - link "Réglages" [ref=f2e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f2e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f2e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e141]: ES
          - generic [ref=f2e142]:
            - generic [ref=f2e143]: Elhadji SuperAdmin
            - generic [ref=f2e144]: Super-administrateur
        - generic [ref=f2e145]:
          - button "Se déconnecter" [ref=f2e146] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e151] [cursor=pointer]
    - generic [ref=f2e159]:
      - banner [ref=f2e160]:
        - link "Rechercher un événement…" [ref=f2e162] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e167]:
          - button "Notifications, 65 non lues" [ref=f2e169] [cursor=pointer]:
            - generic [ref=f2e173]: "65"
          - button "Elhadji SuperAdmin" [ref=f2e175] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e176]: ES
      - main [ref=f2e178]:
        - generic [ref=f2e180]:
          - generic [ref=f2e183]:
            - status [ref=f2e185]: En direct
            - heading "Notifications" [level=1] [ref=f2e187]
            - paragraph [ref=f2e188]: "Supervision des envois : application, SMS, email et notifications push. Chiffres arrêtés à l’heure de Dakar."
          - region [ref=f2e189]:
            - heading "Compteurs" [level=2] [ref=f2e190]
            - generic [ref=f2e191]:
              - generic [ref=f2e192]:
                - paragraph [ref=f2e194]: SMS aujourd'hui
                - paragraph [ref=f2e198]: "264"
                - paragraph [ref=f2e199]: Tous les SMS du jour, indispensables, optionnels et codes de connexion.
              - generic [ref=f2e200]:
                - paragraph [ref=f2e202]: SMS optionnels aujourd'hui
                - paragraph [ref=f2e207]: "17"
                - paragraph [ref=f2e208]: "Plafond : 20 000 par jour, alerte à 16 000."
              - generic [ref=f2e209]:
                - paragraph [ref=f2e211]: SMS ce mois-ci
                - paragraph [ref=f2e218]: "264"
                - paragraph [ref=f2e219]: En novembre 2026, dont 3 codes de connexion et 1 à l’issue incertaine (peut-être facturé)
          - region [ref=f2e220]:
            - heading "Envois" [level=2] [ref=f2e221]
            - tablist "Filtrer par statut" [ref=f2e224]:
              - tab "Toutes" [selected] [ref=f2e225] [cursor=pointer]
              - tab "En attente , 1916" [ref=f2e227] [cursor=pointer]:
                - generic [ref=f2e228]: En attente
                - generic [ref=f2e229]:
                  - generic [ref=f2e230]: ","
                  - text: "1916"
              - tab "En cours d'envoi , 0" [ref=f2e231] [cursor=pointer]:
                - generic [ref=f2e232]: En cours d'envoi
                - generic [ref=f2e233]:
                  - generic [ref=f2e234]: ","
                  - text: "0"
              - tab "Envoyée , 664" [ref=f2e235] [cursor=pointer]:
                - generic [ref=f2e236]: Envoyée
                - generic [ref=f2e237]:
                  - generic [ref=f2e238]: ","
                  - text: "664"
              - tab "En échec , 1" [ref=f2e239] [cursor=pointer]:
                - generic [ref=f2e240]: En échec
                - generic [ref=f2e241]:
                  - generic [ref=f2e242]: ","
                  - text: "1"
              - tab "Non envoyée , 1482" [ref=f2e243] [cursor=pointer]:
                - generic [ref=f2e244]: Non envoyée
                - generic [ref=f2e245]:
                  - generic [ref=f2e246]: ","
                  - text: "1482"
              - tab "Annulée , 9" [ref=f2e247] [cursor=pointer]:
                - generic [ref=f2e248]: Annulée
                - generic [ref=f2e249]:
                  - generic [ref=f2e250]: ","
                  - text: "9"
              - tab "Incertaine , 1" [ref=f2e251] [cursor=pointer]:
                - generic [ref=f2e252]: Incertaine
                - generic [ref=f2e253]:
                  - generic [ref=f2e254]: ","
                  - text: "1"
            - search [ref=f2e255]:
              - generic [ref=f2e256]:
                - generic [ref=f2e257]: Rechercher
                - searchbox "Rechercher" [ref=f2e259]
              - generic [ref=f2e260]:
                - generic [ref=f2e261]: Canal
                - combobox "Canal" [ref=f2e264] [cursor=pointer]:
                  - option "Tous les canaux" [selected]
                  - option "Application"
                  - option "SMS"
                  - option "Email"
                  - option "Notification du téléphone"
              - generic [ref=f2e265]:
                - generic [ref=f2e266]: Type
                - combobox "Type" [ref=f2e269] [cursor=pointer]:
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
                  - option "Espèces marquées rendues par l’administration"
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
                  - option "Fin de la pause des commandes"
                  - option "Inscription partenaire reçue"
                  - option "Invitation à contrôler l’entrée"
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
                  - option "Paiement confirmé"
                  - option "Paiement de commande remboursé"
                  - option "Paiement de salle remboursé"
                  - option "Paiement de table remboursé"
                  - option "Paiement en double remboursé"
                  - option "Paiement non abouti"
                  - option "Période d'essai activée"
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
                  - option "Remboursement retardé"
                  - option "Remboursement versé"
                  - option "Remboursements de l'annulation en attente"
                  - option "Remboursements de l'annulation terminés"
                  - option "Remboursements demandés par des clients"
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
                  - option "Signalement traité"
                  - 'option "SMS : argent à vérifier"'
                  - 'option "SMS : produit vérifié"'
                  - 'option "SMS : remboursement de commande à reprendre"'
                  - 'option "SMS aux administrateurs : à valider"'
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
              - generic [ref=f2e270]:
                - generic [ref=f2e271]:
                  - generic [ref=f2e272]: Du
                  - textbox "Du" [ref=f2e274]
                - generic [ref=f2e275]:
                  - generic [ref=f2e276]: Au
                  - textbox "Au" [ref=f2e278]
            - tabpanel "Toutes" [ref=f2e279]:
              - generic [ref=f2e280]:
                - region "Notifications de la boîte d’envoi" [ref=f2e282]:
                  - table [ref=f2e283]:
                    - caption [ref=f2e284]: Notifications de la boîte d’envoi
                    - rowgroup [ref=f2e285]:
                      - row [ref=f2e286]:
                        - columnheader "Date" [ref=f2e287]
                        - columnheader "Type" [ref=f2e288]
                        - columnheader "Canal" [ref=f2e289]
                        - columnheader "Destinataire" [ref=f2e290]
                        - columnheader "Statut" [ref=f2e291]
                        - columnheader "Motif" [ref=f2e292]
                        - columnheader "Détail" [ref=f2e293]
                    - rowgroup [ref=f2e294]:
                      - row [ref=f2e295]:
                        - cell [ref=f2e296]:
                          - time [ref=f2e297]: dim. 29 nov. 2026 à 22:02
                        - cell "Nouveau filleul" [ref=f2e298]
                        - cell "Application" [ref=f2e301]
                        - cell "Fatou M." [ref=f2e302]
                        - cell "En attente" [ref=f2e303]
                        - cell "—" [ref=f2e307]
                        - cell [ref=f2e308]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 22:02" [ref=f2e309] [cursor=pointer]':
                            - /url: /admin/notifications/ba67b2c6-8dcc-42af-bd3c-f4253065a074
                            - generic [ref=f2e310]: Voir
                      - row [ref=f2e314]:
                        - cell [ref=f2e315]:
                          - time [ref=f2e316]: dim. 29 nov. 2026 à 22:02
                        - cell "Nouveau filleul" [ref=f2e317]
                        - cell "Notification du téléphone" [ref=f2e320]
                        - cell "Fatou M." [ref=f2e321]
                        - cell "En attente" [ref=f2e322]
                        - cell "—" [ref=f2e326]
                        - cell [ref=f2e327]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 22:02" [ref=f2e328] [cursor=pointer]':
                            - /url: /admin/notifications/67f26ea1-23fa-4e80-b24d-6b98c9a83bf7
                            - generic [ref=f2e329]: Voir
                      - row [ref=f2e333]:
                        - cell [ref=f2e334]:
                          - time [ref=f2e335]: dim. 29 nov. 2026 à 22:02
                        - cell "Nouveau filleul" [ref=f2e336]
                        - cell "Application" [ref=f2e339]
                        - cell "Fatou M." [ref=f2e340]
                        - cell "En attente" [ref=f2e341]
                        - cell "—" [ref=f2e345]
                        - cell [ref=f2e346]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 22:02" [ref=f2e347] [cursor=pointer]':
                            - /url: /admin/notifications/f99cb0a8-6806-4993-8f82-ece147eaca7a
                            - generic [ref=f2e348]: Voir
                      - row [ref=f2e352]:
                        - cell [ref=f2e353]:
                          - time [ref=f2e354]: dim. 29 nov. 2026 à 22:02
                        - cell "Nouveau filleul" [ref=f2e355]
                        - cell "Notification du téléphone" [ref=f2e358]
                        - cell "Fatou M." [ref=f2e359]
                        - cell "En attente" [ref=f2e360]
                        - cell "—" [ref=f2e364]
                        - cell [ref=f2e365]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 22:02" [ref=f2e366] [cursor=pointer]':
                            - /url: /admin/notifications/bbbb854e-c4d2-4510-90d3-01d13339f997
                            - generic [ref=f2e367]: Voir
                      - row [ref=f2e371]:
                        - cell [ref=f2e372]:
                          - time [ref=f2e373]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e374]
                        - cell "Email" [ref=f2e377]
                        - cell "Awa S." [ref=f2e378]
                        - cell "Non envoyée" [ref=f2e379]
                        - cell "Adresse email non vérifiée" [ref=f2e383]
                        - cell [ref=f2e384]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e385] [cursor=pointer]':
                            - /url: /admin/notifications/f95d9368-de60-4bbd-9a1b-e5382f9ac135
                            - generic [ref=f2e386]: Voir
                      - row [ref=f2e390]:
                        - cell [ref=f2e391]:
                          - time [ref=f2e392]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e393]
                        - cell "Email" [ref=f2e396]
                        - cell "Awa S." [ref=f2e397]
                        - cell "Non envoyée" [ref=f2e398]
                        - cell "Adresse email non vérifiée" [ref=f2e402]
                        - cell [ref=f2e403]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e404] [cursor=pointer]':
                            - /url: /admin/notifications/f6e7da9d-aeb1-4d54-882b-6a49139656ea
                            - generic [ref=f2e405]: Voir
                      - row [ref=f2e409]:
                        - cell [ref=f2e410]:
                          - time [ref=f2e411]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e412]
                        - cell "SMS" [ref=f2e415]
                        - cell "Awa S." [ref=f2e416]
                        - cell "En attente" [ref=f2e417]
                        - cell "—" [ref=f2e421]
                        - cell [ref=f2e422]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e423] [cursor=pointer]':
                            - /url: /admin/notifications/f3b94d33-52d5-48e6-9fdd-8a18055100aa
                            - generic [ref=f2e424]: Voir
                      - row [ref=f2e428]:
                        - cell [ref=f2e429]:
                          - time [ref=f2e430]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée (établissement)" [ref=f2e431]
                        - cell "Application" [ref=f2e434]
                        - cell "Mariama N." [ref=f2e435]
                        - cell "En attente" [ref=f2e436]
                        - cell "—" [ref=f2e440]
                        - cell [ref=f2e441]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 22:01" [ref=f2e442] [cursor=pointer]':
                            - /url: /admin/notifications/e5317b6a-ecc3-47d7-aa86-3677e173200b
                            - generic [ref=f2e443]: Voir
                      - row [ref=f2e447]:
                        - cell [ref=f2e448]:
                          - time [ref=f2e449]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e450]
                        - cell "Application" [ref=f2e453]
                        - cell "Awa S." [ref=f2e454]
                        - cell "En attente" [ref=f2e455]
                        - cell "—" [ref=f2e459]
                        - cell [ref=f2e460]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e461] [cursor=pointer]':
                            - /url: /admin/notifications/e1ede46c-2ec5-4194-8437-382d071c1352
                            - generic [ref=f2e462]: Voir
                      - row [ref=f2e466]:
                        - cell [ref=f2e467]:
                          - time [ref=f2e468]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée (établissement)" [ref=f2e469]
                        - cell "Notification du téléphone" [ref=f2e472]
                        - cell "Mariama N." [ref=f2e473]
                        - cell "En attente" [ref=f2e474]
                        - cell "—" [ref=f2e478]
                        - cell [ref=f2e479]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 22:01" [ref=f2e480] [cursor=pointer]':
                            - /url: /admin/notifications/d2c6e5fb-4c93-4f62-8bdb-814321bf7c5a
                            - generic [ref=f2e481]: Voir
                      - row [ref=f2e485]:
                        - cell [ref=f2e486]:
                          - time [ref=f2e487]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée (établissement)" [ref=f2e488]
                        - cell "Notification du téléphone" [ref=f2e491]
                        - cell "Mariama N." [ref=f2e492]
                        - cell "En attente" [ref=f2e493]
                        - cell "—" [ref=f2e497]
                        - cell [ref=f2e498]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 22:01" [ref=f2e499] [cursor=pointer]':
                            - /url: /admin/notifications/ce1eafe5-27de-4e7c-84fd-397304d52aff
                            - generic [ref=f2e500]: Voir
                      - row [ref=f2e504]:
                        - cell [ref=f2e505]:
                          - time [ref=f2e506]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e507]
                        - cell "Notification du téléphone" [ref=f2e510]
                        - cell "Awa S." [ref=f2e511]
                        - cell "En attente" [ref=f2e512]
                        - cell "—" [ref=f2e516]
                        - cell [ref=f2e517]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e518] [cursor=pointer]':
                            - /url: /admin/notifications/a8a36f3d-73c6-4fbd-a177-7434c40c4aac
                            - generic [ref=f2e519]: Voir
                      - row [ref=f2e523]:
                        - cell [ref=f2e524]:
                          - time [ref=f2e525]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e526]
                        - cell "Notification du téléphone" [ref=f2e529]
                        - cell "Awa S." [ref=f2e530]
                        - cell "En attente" [ref=f2e531]
                        - cell "—" [ref=f2e535]
                        - cell [ref=f2e536]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e537] [cursor=pointer]':
                            - /url: /admin/notifications/a8439f43-e34b-47a6-a18a-affa66617fd1
                            - generic [ref=f2e538]: Voir
                      - row [ref=f2e542]:
                        - cell [ref=f2e543]:
                          - time [ref=f2e544]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée (établissement)" [ref=f2e545]
                        - cell "Application" [ref=f2e548]
                        - cell "Mariama N." [ref=f2e549]
                        - cell "En attente" [ref=f2e550]
                        - cell "—" [ref=f2e554]
                        - cell [ref=f2e555]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 22:01" [ref=f2e556] [cursor=pointer]':
                            - /url: /admin/notifications/a7629d57-9482-453b-8580-d3c080821f7c
                            - generic [ref=f2e557]: Voir
                      - row [ref=f2e561]:
                        - cell [ref=f2e562]:
                          - time [ref=f2e563]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e564]
                        - cell "Notification du téléphone" [ref=f2e567]
                        - cell "Awa S." [ref=f2e568]
                        - cell "En attente" [ref=f2e569]
                        - cell "—" [ref=f2e573]
                        - cell [ref=f2e574]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e575] [cursor=pointer]':
                            - /url: /admin/notifications/9b59ee64-680a-4bc3-9668-705d9e47c5a4
                            - generic [ref=f2e576]: Voir
                      - row [ref=f2e580]:
                        - cell [ref=f2e581]:
                          - time [ref=f2e582]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e583]
                        - cell "Application" [ref=f2e586]
                        - cell "Awa S." [ref=f2e587]
                        - cell "En attente" [ref=f2e588]
                        - cell "—" [ref=f2e592]
                        - cell [ref=f2e593]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e594] [cursor=pointer]':
                            - /url: /admin/notifications/847b098f-1d6b-454a-a54f-bfe290a0096c
                            - generic [ref=f2e595]: Voir
                      - row [ref=f2e599]:
                        - cell [ref=f2e600]:
                          - time [ref=f2e601]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e602]
                        - cell "Email" [ref=f2e605]
                        - cell "Awa S." [ref=f2e606]
                        - cell "Non envoyée" [ref=f2e607]
                        - cell "Adresse email non vérifiée" [ref=f2e611]
                        - cell [ref=f2e612]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e613] [cursor=pointer]':
                            - /url: /admin/notifications/800b7c54-d989-494a-b271-585fb20237cd
                            - generic [ref=f2e614]: Voir
                      - row [ref=f2e618]:
                        - cell [ref=f2e619]:
                          - time [ref=f2e620]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée (établissement)" [ref=f2e621]
                        - cell "Notification du téléphone" [ref=f2e624]
                        - cell "Mariama N." [ref=f2e625]
                        - cell "En attente" [ref=f2e626]
                        - cell "—" [ref=f2e630]
                        - cell [ref=f2e631]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 22:01" [ref=f2e632] [cursor=pointer]':
                            - /url: /admin/notifications/686d5055-c6c2-4530-9a64-38b1157fbd83
                            - generic [ref=f2e633]: Voir
                      - row [ref=f2e637]:
                        - cell [ref=f2e638]:
                          - time [ref=f2e639]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée" [ref=f2e640]
                        - cell "SMS" [ref=f2e643]
                        - cell "Awa S." [ref=f2e644]
                        - cell "En attente" [ref=f2e645]
                        - cell "—" [ref=f2e649]
                        - cell [ref=f2e650]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 22:01" [ref=f2e651] [cursor=pointer]':
                            - /url: /admin/notifications/681ce18e-606a-42f7-ae08-7a17ac542b89
                            - generic [ref=f2e652]: Voir
                      - row [ref=f2e656]:
                        - cell [ref=f2e657]:
                          - time [ref=f2e658]: dim. 29 nov. 2026 à 22:01
                        - cell "Commande annulée (établissement)" [ref=f2e659]
                        - cell "Application" [ref=f2e662]
                        - cell "Mariama N." [ref=f2e663]
                        - cell "En attente" [ref=f2e664]
                        - cell "—" [ref=f2e668]
                        - cell [ref=f2e669]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 22:01" [ref=f2e670] [cursor=pointer]':
                            - /url: /admin/notifications/3c6b437f-106c-4a51-ad95-228fbb8fa483
                            - generic [ref=f2e671]: Voir
                - navigation "Pages des notifications" [ref=f2e675]:
                  - button "Précédent" [disabled] [ref=f2e676]
                  - paragraph [ref=f2e681]:
                    - text: Page 1 sur 204
                    - generic [ref=f2e682]: · 4 073 résultats
                  - button "Suivant" [ref=f2e683] [cursor=pointer]
          - region [ref=f2e688]:
            - generic [ref=f2e689]:
              - heading "Par jour et par canal" [level=2] [ref=f2e690]
              - paragraph [ref=f2e691]: 14 derniers jours, heure de Dakar.
            - region "Notifications par jour et par canal" [ref=f2e693]:
              - table [ref=f2e694]:
                - caption [ref=f2e695]: Notifications par jour et par canal
                - rowgroup [ref=f2e696]:
                  - row [ref=f2e697]:
                    - columnheader "Jour" [ref=f2e698]
                    - columnheader "Canal" [ref=f2e699]
                    - columnheader "Envoyées" [ref=f2e700]
                    - columnheader "En échec" [ref=f2e701]
                    - columnheader "Non envoyées" [ref=f2e702]
                    - columnheader "Incertaines" [ref=f2e703]
                    - columnheader "Annulées" [ref=f2e704]
                - rowgroup [ref=f2e705]:
                  - row [ref=f2e706]:
                    - cell "29 nov. 2026" [ref=f2e707]
                    - cell "Email" [ref=f2e708]
                    - cell "0" [ref=f2e709]
                    - cell "0" [ref=f2e710]
                    - cell "1 064" [ref=f2e711]
                    - cell "0" [ref=f2e712]
                    - cell "0" [ref=f2e713]
                  - row [ref=f2e714]:
                    - cell "29 nov. 2026" [ref=f2e715]
                    - cell "Application" [ref=f2e716]
                    - cell "401" [ref=f2e717]
                    - cell "0" [ref=f2e718]
                    - cell "0" [ref=f2e719]
                    - cell "0" [ref=f2e720]
                    - cell "3" [ref=f2e721]
                  - row [ref=f2e722]:
                    - cell "29 nov. 2026" [ref=f2e723]
                    - cell "Notification du téléphone" [ref=f2e724]
                    - cell "0" [ref=f2e725]
                    - cell "0" [ref=f2e726]
                    - cell "401" [ref=f2e727]
                    - cell "0" [ref=f2e728]
                    - cell "3" [ref=f2e729]
                  - row [ref=f2e730]:
                    - cell "29 nov. 2026" [ref=f2e731]
                    - cell "SMS" [ref=f2e732]
                    - cell "263" [ref=f2e733]
                    - cell "1" [ref=f2e734]
                    - cell "0" [ref=f2e735]
                    - cell "1" [ref=f2e736]
                    - cell "3" [ref=f2e737]
  - alert [ref=f2e738]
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
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH });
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