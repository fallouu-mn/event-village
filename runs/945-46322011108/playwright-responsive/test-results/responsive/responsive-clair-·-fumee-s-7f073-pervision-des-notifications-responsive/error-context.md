# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-notifications — Supervision des notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-notifications (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-notifications à 360 px : exception sur /admin/notifications : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f5e69]:
          - paragraph [ref=f5e70]: Finances
          - link "Finance" [ref=f5e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e76]:
          - paragraph [ref=f5e77]: Engagement
          - generic [ref=f5e78]:
            - link "Parrainage" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e93]:
          - paragraph [ref=f5e94]: Système
          - generic [ref=f5e95]:
            - link "Réglages" [ref=f5e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e141]: ES
          - generic [ref=f5e142]:
            - generic [ref=f5e143]: Elhadji SuperAdmin
            - generic [ref=f5e144]: Super-administrateur
        - generic [ref=f5e145]:
          - button "Se déconnecter" [ref=f5e146] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e151] [cursor=pointer]
    - generic [ref=f5e155]:
      - banner [ref=f5e156]:
        - link "Rechercher un événement…" [ref=f5e158] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e163]:
          - button "Notifications, 65 non lues" [ref=f5e165] [cursor=pointer]:
            - generic [ref=f5e169]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e171] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e172]: ES
      - main [ref=f5e174]:
        - generic [ref=f5e176]:
          - generic [ref=f5e179]:
            - status [ref=f5e181]: En direct
            - heading "Notifications" [level=1] [ref=f5e183]
            - paragraph [ref=f5e184]: "Supervision des envois : application, SMS, email et notifications push. Chiffres arrêtés à l’heure de Dakar."
          - region [ref=f5e185]:
            - heading "Compteurs" [level=2] [ref=f5e186]
            - generic [ref=f5e187]:
              - generic [ref=f5e188]:
                - paragraph [ref=f5e190]: SMS aujourd'hui
                - paragraph [ref=f5e194]: "264"
                - paragraph [ref=f5e195]: Tous les SMS du jour, indispensables, optionnels et codes de connexion.
              - generic [ref=f5e196]:
                - paragraph [ref=f5e198]: SMS optionnels aujourd'hui
                - paragraph [ref=f5e203]: "17"
                - paragraph [ref=f5e204]: "Plafond : 20 000 par jour, alerte à 16 000."
              - generic [ref=f5e205]:
                - paragraph [ref=f5e207]: SMS ce mois-ci
                - paragraph [ref=f5e214]: "264"
                - paragraph [ref=f5e215]: En novembre 2026, dont 3 codes de connexion et 1 à l’issue incertaine (peut-être facturé)
          - region [ref=f5e216]:
            - heading "Envois" [level=2] [ref=f5e217]
            - tablist "Filtrer par statut" [ref=f5e220]:
              - tab "Toutes" [selected] [ref=f5e221] [cursor=pointer]
              - tab "En attente , 1987" [ref=f5e223] [cursor=pointer]:
                - generic [ref=f5e224]: En attente
                - generic [ref=f5e225]:
                  - generic [ref=f5e226]: ","
                  - text: "1987"
              - tab "En cours d'envoi , 0" [ref=f5e227] [cursor=pointer]:
                - generic [ref=f5e228]: En cours d'envoi
                - generic [ref=f5e229]:
                  - generic [ref=f5e230]: ","
                  - text: "0"
              - tab "Envoyée , 664" [ref=f5e231] [cursor=pointer]:
                - generic [ref=f5e232]: Envoyée
                - generic [ref=f5e233]:
                  - generic [ref=f5e234]: ","
                  - text: "664"
              - tab "En échec , 1" [ref=f5e235] [cursor=pointer]:
                - generic [ref=f5e236]: En échec
                - generic [ref=f5e237]:
                  - generic [ref=f5e238]: ","
                  - text: "1"
              - tab "Non envoyée , 1506" [ref=f5e239] [cursor=pointer]:
                - generic [ref=f5e240]: Non envoyée
                - generic [ref=f5e241]:
                  - generic [ref=f5e242]: ","
                  - text: "1506"
              - tab "Annulée , 9" [ref=f5e243] [cursor=pointer]:
                - generic [ref=f5e244]: Annulée
                - generic [ref=f5e245]:
                  - generic [ref=f5e246]: ","
                  - text: "9"
              - tab "Incertaine , 1" [ref=f5e247] [cursor=pointer]:
                - generic [ref=f5e248]: Incertaine
                - generic [ref=f5e249]:
                  - generic [ref=f5e250]: ","
                  - text: "1"
            - search [ref=f5e251]:
              - generic [ref=f5e252]:
                - generic [ref=f5e253]: Rechercher
                - searchbox "Rechercher" [ref=f5e255]
              - generic [ref=f5e256]:
                - generic [ref=f5e257]: Canal
                - combobox "Canal" [ref=f5e260] [cursor=pointer]:
                  - option "Tous les canaux" [selected]
                  - option "Application"
                  - option "SMS"
                  - option "Email"
                  - option "Notification du téléphone"
              - generic [ref=f5e261]:
                - generic [ref=f5e262]: Type
                - combobox "Type" [ref=f5e265] [cursor=pointer]:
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
                  - option "Remboursement non versé depuis 10 jours"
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
                  - option "Signalement reçu"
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
              - generic [ref=f5e266]:
                - generic [ref=f5e267]:
                  - generic [ref=f5e268]: Du
                  - textbox "Du" [ref=f5e270]
                - generic [ref=f5e271]:
                  - generic [ref=f5e272]: Au
                  - textbox "Au" [ref=f5e274]
            - tabpanel "Toutes" [ref=f5e275]:
              - generic [ref=f5e276]:
                - region "Notifications de la boîte d’envoi" [ref=f5e278]:
                  - table [ref=f5e279]:
                    - caption [ref=f5e280]: Notifications de la boîte d’envoi
                    - rowgroup [ref=f5e281]:
                      - row [ref=f5e282]:
                        - columnheader "Date" [ref=f5e283]
                        - columnheader "Type" [ref=f5e284]
                        - columnheader "Canal" [ref=f5e285]
                        - columnheader "Destinataire" [ref=f5e286]
                        - columnheader "Statut" [ref=f5e287]
                        - columnheader "Motif" [ref=f5e288]
                        - columnheader "Détail" [ref=f5e289]
                    - rowgroup [ref=f5e290]:
                      - row [ref=f5e291]:
                        - cell [ref=f5e292]:
                          - time [ref=f5e293]: dim. 29 nov. 2026 à 23:24
                        - cell "Nouveau filleul" [ref=f5e294]
                        - cell "Notification du téléphone" [ref=f5e297]
                        - cell "Fatou M." [ref=f5e298]
                        - cell "En attente" [ref=f5e299]
                        - cell "—" [ref=f5e303]
                        - cell [ref=f5e304]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 23:24" [ref=f5e305] [cursor=pointer]':
                            - /url: /admin/notifications/0fbe6eef-7ca6-4a9e-b722-b7b289f1b7b9
                            - generic [ref=f5e306]: Voir
                      - row [ref=f5e310]:
                        - cell [ref=f5e311]:
                          - time [ref=f5e312]: dim. 29 nov. 2026 à 23:24
                        - cell "Nouveau filleul" [ref=f5e313]
                        - cell "Application" [ref=f5e316]
                        - cell "Fatou M." [ref=f5e317]
                        - cell "En attente" [ref=f5e318]
                        - cell "—" [ref=f5e322]
                        - cell [ref=f5e323]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 23:24" [ref=f5e324] [cursor=pointer]':
                            - /url: /admin/notifications/06b40d79-c940-4e2d-adb5-da55bde75dd7
                            - generic [ref=f5e325]: Voir
                      - row [ref=f5e329]:
                        - cell [ref=f5e330]:
                          - time [ref=f5e331]: dim. 29 nov. 2026 à 23:24
                        - cell "Nouveau filleul" [ref=f5e332]
                        - cell "Application" [ref=f5e335]
                        - cell "Fatou M." [ref=f5e336]
                        - cell "En attente" [ref=f5e337]
                        - cell "—" [ref=f5e341]
                        - cell [ref=f5e342]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 23:24" [ref=f5e343] [cursor=pointer]':
                            - /url: /admin/notifications/5745d3d9-1ce3-44fa-8137-74e1dbb3f7f7
                            - generic [ref=f5e344]: Voir
                      - row [ref=f5e348]:
                        - cell [ref=f5e349]:
                          - time [ref=f5e350]: dim. 29 nov. 2026 à 23:24
                        - cell "Nouveau filleul" [ref=f5e351]
                        - cell "Notification du téléphone" [ref=f5e354]
                        - cell "Fatou M." [ref=f5e355]
                        - cell "En attente" [ref=f5e356]
                        - cell "—" [ref=f5e360]
                        - cell [ref=f5e361]:
                          - 'link "Voir le détail : Nouveau filleul, dim. 29 nov. 2026 à 23:24" [ref=f5e362] [cursor=pointer]':
                            - /url: /admin/notifications/178089c5-05ef-45f9-8005-a349b4528201
                            - generic [ref=f5e363]: Voir
                      - row [ref=f5e367]:
                        - cell [ref=f5e368]:
                          - time [ref=f5e369]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e370]
                        - cell "SMS" [ref=f5e373]
                        - cell "Mariama N." [ref=f5e374]
                        - cell "En attente" [ref=f5e375]
                        - cell "—" [ref=f5e379]
                        - cell [ref=f5e380]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e381] [cursor=pointer]':
                            - /url: /admin/notifications/eb092497-a886-4d55-ba2a-8f2d16cd90e7
                            - generic [ref=f5e382]: Voir
                      - row [ref=f5e386]:
                        - cell [ref=f5e387]:
                          - time [ref=f5e388]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e389]
                        - cell "Application" [ref=f5e392]
                        - cell "Awa S." [ref=f5e393]
                        - cell "En attente" [ref=f5e394]
                        - cell "—" [ref=f5e398]
                        - cell [ref=f5e399]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e400] [cursor=pointer]':
                            - /url: /admin/notifications/e5c294d8-8824-4b76-ad49-f0d336282ce3
                            - generic [ref=f5e401]: Voir
                      - row [ref=f5e405]:
                        - cell [ref=f5e406]:
                          - time [ref=f5e407]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e408]
                        - cell "SMS" [ref=f5e411]
                        - cell "Mariama N." [ref=f5e412]
                        - cell "En attente" [ref=f5e413]
                        - cell "—" [ref=f5e417]
                        - cell [ref=f5e418]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e419] [cursor=pointer]':
                            - /url: /admin/notifications/d93ae8b6-b727-4bf8-99a9-e11542daf5e2
                            - generic [ref=f5e420]: Voir
                      - row [ref=f5e424]:
                        - cell [ref=f5e425]:
                          - time [ref=f5e426]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e427]
                        - cell "Email" [ref=f5e430]
                        - cell "Awa S." [ref=f5e431]
                        - cell "Non envoyée" [ref=f5e432]
                        - cell "Adresse email non vérifiée" [ref=f5e436]
                        - cell [ref=f5e437]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e438] [cursor=pointer]':
                            - /url: /admin/notifications/d87dfedb-f748-4437-9267-8b0d96d45bdf
                            - generic [ref=f5e439]: Voir
                      - row [ref=f5e443]:
                        - cell [ref=f5e444]:
                          - time [ref=f5e445]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e446]
                        - cell "SMS" [ref=f5e449]
                        - cell "Awa S." [ref=f5e450]
                        - cell "En attente" [ref=f5e451]
                        - cell "—" [ref=f5e455]
                        - cell [ref=f5e456]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e457] [cursor=pointer]':
                            - /url: /admin/notifications/cd1742f2-61bc-45ef-8af2-de7949422bec
                            - generic [ref=f5e458]: Voir
                      - row [ref=f5e462]:
                        - cell [ref=f5e463]:
                          - time [ref=f5e464]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e465]
                        - cell "Application" [ref=f5e468]
                        - cell "Awa S." [ref=f5e469]
                        - cell "En attente" [ref=f5e470]
                        - cell "—" [ref=f5e474]
                        - cell [ref=f5e475]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e476] [cursor=pointer]':
                            - /url: /admin/notifications/bd695615-373e-4c85-a1db-1024a7991519
                            - generic [ref=f5e477]: Voir
                      - row [ref=f5e481]:
                        - cell [ref=f5e482]:
                          - time [ref=f5e483]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e484]
                        - cell "Email" [ref=f5e487]
                        - cell "Mariama N." [ref=f5e488]
                        - cell "Non envoyée" [ref=f5e489]
                        - cell "Adresse email non vérifiée" [ref=f5e493]
                        - cell [ref=f5e494]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e495] [cursor=pointer]':
                            - /url: /admin/notifications/bc5c3e2d-6951-4d0f-b8c5-e22766d0d9a7
                            - generic [ref=f5e496]: Voir
                      - row [ref=f5e500]:
                        - cell [ref=f5e501]:
                          - time [ref=f5e502]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e503]
                        - cell "Email" [ref=f5e506]
                        - cell "Awa S." [ref=f5e507]
                        - cell "Non envoyée" [ref=f5e508]
                        - cell "Adresse email non vérifiée" [ref=f5e512]
                        - cell [ref=f5e513]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e514] [cursor=pointer]':
                            - /url: /admin/notifications/b46f68df-5e7f-4218-babc-b65827da420c
                            - generic [ref=f5e515]: Voir
                      - row [ref=f5e519]:
                        - cell [ref=f5e520]:
                          - time [ref=f5e521]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e522]
                        - cell "Notification du téléphone" [ref=f5e525]
                        - cell "Mariama N." [ref=f5e526]
                        - cell "En attente" [ref=f5e527]
                        - cell "—" [ref=f5e531]
                        - cell [ref=f5e532]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e533] [cursor=pointer]':
                            - /url: /admin/notifications/b2844459-ac81-4fbd-bd6b-aeef6355cf2e
                            - generic [ref=f5e534]: Voir
                      - row [ref=f5e538]:
                        - cell [ref=f5e539]:
                          - time [ref=f5e540]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e541]
                        - cell "Email" [ref=f5e544]
                        - cell "Mariama N." [ref=f5e545]
                        - cell "Non envoyée" [ref=f5e546]
                        - cell "Adresse email non vérifiée" [ref=f5e550]
                        - cell [ref=f5e551]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e552] [cursor=pointer]':
                            - /url: /admin/notifications/9f13af58-6edd-45bf-9b21-c5c3d5debe0c
                            - generic [ref=f5e553]: Voir
                      - row [ref=f5e557]:
                        - cell [ref=f5e558]:
                          - time [ref=f5e559]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e560]
                        - cell "Notification du téléphone" [ref=f5e563]
                        - cell "Awa S." [ref=f5e564]
                        - cell "En attente" [ref=f5e565]
                        - cell "—" [ref=f5e569]
                        - cell [ref=f5e570]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e571] [cursor=pointer]':
                            - /url: /admin/notifications/9ec54cd9-16ad-4871-bfb2-e775e5a92b4a
                            - generic [ref=f5e572]: Voir
                      - row [ref=f5e576]:
                        - cell [ref=f5e577]:
                          - time [ref=f5e578]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e579]
                        - cell "SMS" [ref=f5e582]
                        - cell "Awa S." [ref=f5e583]
                        - cell "En attente" [ref=f5e584]
                        - cell "—" [ref=f5e588]
                        - cell [ref=f5e589]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e590] [cursor=pointer]':
                            - /url: /admin/notifications/8c088c98-7ca6-417f-9885-ae293960b6da
                            - generic [ref=f5e591]: Voir
                      - row [ref=f5e595]:
                        - cell [ref=f5e596]:
                          - time [ref=f5e597]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e598]
                        - cell "Notification du téléphone" [ref=f5e601]
                        - cell "Mariama N." [ref=f5e602]
                        - cell "En attente" [ref=f5e603]
                        - cell "—" [ref=f5e607]
                        - cell [ref=f5e608]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e609] [cursor=pointer]':
                            - /url: /admin/notifications/7a4126e8-5429-4e08-a817-af3ca6be3cdc
                            - generic [ref=f5e610]: Voir
                      - row [ref=f5e614]:
                        - cell [ref=f5e615]:
                          - time [ref=f5e616]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e617]
                        - cell "Notification du téléphone" [ref=f5e620]
                        - cell "Awa S." [ref=f5e621]
                        - cell "En attente" [ref=f5e622]
                        - cell "—" [ref=f5e626]
                        - cell [ref=f5e627]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e628] [cursor=pointer]':
                            - /url: /admin/notifications/74a72609-38d1-4d5e-ba06-fd5e426d4289
                            - generic [ref=f5e629]: Voir
                      - row [ref=f5e633]:
                        - cell [ref=f5e634]:
                          - time [ref=f5e635]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée (établissement)" [ref=f5e636]
                        - cell "Application" [ref=f5e639]
                        - cell "Mariama N." [ref=f5e640]
                        - cell "En attente" [ref=f5e641]
                        - cell "—" [ref=f5e645]
                        - cell [ref=f5e646]:
                          - 'link "Voir le détail : Commande annulée (établissement), dim. 29 nov. 2026 à 23:23" [ref=f5e647] [cursor=pointer]':
                            - /url: /admin/notifications/742b1b5a-1e9d-4e3d-893d-def07840ca46
                            - generic [ref=f5e648]: Voir
                      - row [ref=f5e652]:
                        - cell [ref=f5e653]:
                          - time [ref=f5e654]: dim. 29 nov. 2026 à 23:23
                        - cell "Commande annulée" [ref=f5e655]
                        - cell "Application" [ref=f5e658]
                        - cell "Awa S." [ref=f5e659]
                        - cell "En attente" [ref=f5e660]
                        - cell "—" [ref=f5e664]
                        - cell [ref=f5e665]:
                          - 'link "Voir le détail : Commande annulée, dim. 29 nov. 2026 à 23:23" [ref=f5e666] [cursor=pointer]':
                            - /url: /admin/notifications/6eacb812-cb3f-4e7a-aaad-c3fe4d428b63
                            - generic [ref=f5e667]: Voir
                - navigation "Pages des notifications" [ref=f5e671]:
                  - button "Précédent" [disabled] [ref=f5e672]
                  - paragraph [ref=f5e677]:
                    - text: Page 1 sur 209
                    - generic [ref=f5e678]: · 4 168 résultats
                  - button "Suivant" [ref=f5e679] [cursor=pointer]
          - region [ref=f5e684]:
            - generic [ref=f5e685]:
              - heading "Par jour et par canal" [level=2] [ref=f5e686]
              - paragraph [ref=f5e687]: 14 derniers jours, heure de Dakar.
            - region "Notifications par jour et par canal" [ref=f5e689]:
              - table [ref=f5e690]:
                - caption [ref=f5e691]: Notifications par jour et par canal
                - rowgroup [ref=f5e692]:
                  - row [ref=f5e693]:
                    - columnheader "Jour" [ref=f5e694]
                    - columnheader "Canal" [ref=f5e695]
                    - columnheader "Envoyées" [ref=f5e696]
                    - columnheader "En échec" [ref=f5e697]
                    - columnheader "Non envoyées" [ref=f5e698]
                    - columnheader "Incertaines" [ref=f5e699]
                    - columnheader "Annulées" [ref=f5e700]
                - rowgroup [ref=f5e701]:
                  - row [ref=f5e702]:
                    - cell "29 nov. 2026" [ref=f5e703]
                    - cell "Email" [ref=f5e704]
                    - cell "0" [ref=f5e705]
                    - cell "0" [ref=f5e706]
                    - cell "1 086" [ref=f5e707]
                    - cell "0" [ref=f5e708]
                    - cell "0" [ref=f5e709]
                  - row [ref=f5e710]:
                    - cell "29 nov. 2026" [ref=f5e711]
                    - cell "Application" [ref=f5e712]
                    - cell "401" [ref=f5e713]
                    - cell "0" [ref=f5e714]
                    - cell "0" [ref=f5e715]
                    - cell "0" [ref=f5e716]
                    - cell "3" [ref=f5e717]
                  - row [ref=f5e718]:
                    - cell "29 nov. 2026" [ref=f5e719]
                    - cell "Notification du téléphone" [ref=f5e720]
                    - cell "0" [ref=f5e721]
                    - cell "0" [ref=f5e722]
                    - cell "401" [ref=f5e723]
                    - cell "0" [ref=f5e724]
                    - cell "3" [ref=f5e725]
                  - row [ref=f5e726]:
                    - cell "29 nov. 2026" [ref=f5e727]
                    - cell "SMS" [ref=f5e728]
                    - cell "263" [ref=f5e729]
                    - cell "0" [ref=f5e730]
                    - cell "0" [ref=f5e731]
                    - cell "1" [ref=f5e732]
                    - cell "3" [ref=f5e733]
  - alert [ref=f5e734]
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
      |                                                                                        ^ Error: contrôles responsive de adm-notifications (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```