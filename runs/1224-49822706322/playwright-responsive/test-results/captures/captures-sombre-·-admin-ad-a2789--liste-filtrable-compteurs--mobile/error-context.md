# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · admin >> admin-notifications — Administration — supervision des notifications (liste filtrable, compteurs)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-notifications__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 40 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "40"
            - link "Mon profil (Aïda Diallo)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AD
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e46]:
            - heading "Notifications" [level=1] [ref=e47]
            - paragraph [ref=e48]: "Supervision des envois : application, SMS, email et notifications push. Chiffres arrêtés à l’heure de Dakar."
          - region [ref=e49]:
            - heading "Compteurs" [level=2] [ref=e50]
            - generic [ref=e51]:
              - generic [ref=e56]:
                - paragraph [ref=e57]: SMS aujourd'hui
                - paragraph [ref=e58]: "265"
                - paragraph [ref=e59]: Tous les SMS du jour, indispensables, optionnels et codes de connexion.
              - generic [ref=e65]:
                - paragraph [ref=e66]: SMS optionnels aujourd'hui
                - paragraph [ref=e67]: "17"
                - paragraph [ref=e68]: "Plafond : 20 000 par jour, alerte à 16 000."
              - generic [ref=e76]:
                - paragraph [ref=e77]: SMS ce mois-ci
                - paragraph [ref=e78]: "265"
                - paragraph [ref=e79]: En décembre 2026, dont 4 codes de connexion et 1 à l’issue incertaine (peut-être facturé)
          - region [ref=e80]:
            - heading "Envois" [level=2] [ref=e81]
            - tablist "Filtrer par statut" [ref=e84]:
              - tab "Toutes" [selected] [ref=e85] [cursor=pointer]
              - tab "En attente , 1968" [ref=e87] [cursor=pointer]:
                - generic [ref=e88]: En attente
                - generic [ref=e89]:
                  - generic [ref=e90]: ","
                  - text: "1968"
              - tab "En cours d'envoi , 0" [ref=e91] [cursor=pointer]:
                - generic [ref=e92]: En cours d'envoi
                - generic [ref=e93]:
                  - generic [ref=e94]: ","
                  - text: "0"
              - tab "Envoyée , 665" [ref=e95] [cursor=pointer]:
                - generic [ref=e96]: Envoyée
                - generic [ref=e97]:
                  - generic [ref=e98]: ","
                  - text: "665"
              - tab "En échec , 1" [ref=e99] [cursor=pointer]:
                - generic [ref=e100]: En échec
                - generic [ref=e101]:
                  - generic [ref=e102]: ","
                  - text: "1"
              - tab "Non envoyée , 1500" [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: Non envoyée
                - generic [ref=e105]:
                  - generic [ref=e106]: ","
                  - text: "1500"
              - tab "Annulée , 9" [ref=e107] [cursor=pointer]:
                - generic [ref=e108]: Annulée
                - generic [ref=e109]:
                  - generic [ref=e110]: ","
                  - text: "9"
              - tab "Incertaine , 1" [ref=e111] [cursor=pointer]:
                - generic [ref=e112]: Incertaine
                - generic [ref=e113]:
                  - generic [ref=e114]: ","
                  - text: "1"
            - search [ref=e115]:
              - generic [ref=e116]:
                - generic [ref=e117]: Rechercher
                - searchbox "Rechercher" [ref=e119]
              - generic [ref=e120]:
                - generic [ref=e121]: Canal
                - combobox "Canal" [ref=e124] [cursor=pointer]:
                  - option "Tous les canaux" [selected]
                  - option "Application"
                  - option "SMS"
                  - option "Email"
                  - option "Notification du téléphone"
              - generic [ref=e125]:
                - generic [ref=e126]: Type
                - combobox "Type" [ref=e129] [cursor=pointer]:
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
              - generic [ref=e130]:
                - generic [ref=e131]:
                  - generic [ref=e132]: Du
                  - textbox "Du" [ref=e134]
                - generic [ref=e135]:
                  - generic [ref=e136]: Au
                  - textbox "Au" [ref=e138]
            - tabpanel "Toutes" [ref=e139]:
              - generic [ref=e140]:
                - list "Notifications de la boîte d’envoi" [ref=e142]:
                  - listitem [ref=e143]:
                    - generic [ref=e144]:
                      - generic [ref=e145]:
                        - paragraph [ref=e146]: Erreur en production
                        - generic [ref=e147]: Non envoyée
                      - paragraph [ref=e150]: Email · Aïda D.
                      - paragraph [ref=e151]: Adresse email non vérifiée
                      - generic [ref=e152]:
                        - time [ref=e153]: mer. 16 déc. 2026 à 15:09
                        - link "Voir le détail" [ref=e154] [cursor=pointer]:
                          - /url: /admin/notifications/ea7fe1a6-0f8b-4dce-8e2d-445c880ee560
                  - listitem [ref=e159]:
                    - generic [ref=e160]:
                      - generic [ref=e161]:
                        - paragraph [ref=e162]: Erreur en production
                        - generic [ref=e163]: Non envoyée
                      - paragraph [ref=e166]: Email · Elhadji S.
                      - paragraph [ref=e167]: Adresse email non vérifiée
                      - generic [ref=e168]:
                        - time [ref=e169]: mer. 16 déc. 2026 à 15:09
                        - link "Voir le détail" [ref=e170] [cursor=pointer]:
                          - /url: /admin/notifications/e0004ef7-8943-4006-b2fd-44ee86b81ff9
                  - listitem [ref=e175]:
                    - generic [ref=e176]:
                      - generic [ref=e177]:
                        - paragraph [ref=e178]: Erreur en production
                        - generic [ref=e179]: En attente
                      - paragraph [ref=e182]: Application · Dior A.
                      - generic [ref=e183]:
                        - time [ref=e184]: mer. 16 déc. 2026 à 15:09
                        - link "Voir le détail" [ref=e185] [cursor=pointer]:
                          - /url: /admin/notifications/8f6e0d67-8b88-4b2a-ba62-58ef53194d26
                  - listitem [ref=e190]:
                    - generic [ref=e191]:
                      - generic [ref=e192]:
                        - paragraph [ref=e193]: Erreur en production
                        - generic [ref=e194]: En attente
                      - paragraph [ref=e197]: Application · Elhadji S.
                      - generic [ref=e198]:
                        - time [ref=e199]: mer. 16 déc. 2026 à 15:09
                        - link "Voir le détail" [ref=e200] [cursor=pointer]:
                          - /url: /admin/notifications/4a3dfd50-49b8-497f-95eb-fbc1871d5937
                  - listitem [ref=e205]:
                    - generic [ref=e206]:
                      - generic [ref=e207]:
                        - paragraph [ref=e208]: Erreur en production
                        - generic [ref=e209]: En attente
                      - paragraph [ref=e212]: Application · Aïda D.
                      - generic [ref=e213]:
                        - time [ref=e214]: mer. 16 déc. 2026 à 15:09
                        - link "Voir le détail" [ref=e215] [cursor=pointer]:
                          - /url: /admin/notifications/3047e738-b273-496b-aa0d-706ce9cc325f
                  - listitem [ref=e220]:
                    - generic [ref=e221]:
                      - generic [ref=e222]:
                        - paragraph [ref=e223]: Erreur en production
                        - generic [ref=e224]: Non envoyée
                      - paragraph [ref=e227]: Email · Dior A.
                      - paragraph [ref=e228]: Adresse email non vérifiée
                      - generic [ref=e229]:
                        - time [ref=e230]: mer. 16 déc. 2026 à 15:09
                        - link "Voir le détail" [ref=e231] [cursor=pointer]:
                          - /url: /admin/notifications/1fa5384e-29f7-48d0-b6fe-eb723643778a
                  - listitem [ref=e236]:
                    - generic [ref=e237]:
                      - generic [ref=e238]:
                        - paragraph [ref=e239]: Nouveau filleul
                        - generic [ref=e240]: En attente
                      - paragraph [ref=e243]: Notification du téléphone · Fatou M.
                      - generic [ref=e244]:
                        - time [ref=e245]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e246] [cursor=pointer]:
                          - /url: /admin/notifications/cc02682f-787d-40d3-8fca-3d422a7292b2
                  - listitem [ref=e251]:
                    - generic [ref=e252]:
                      - generic [ref=e253]:
                        - paragraph [ref=e254]: Nouveau filleul
                        - generic [ref=e255]: En attente
                      - paragraph [ref=e258]: Application · Fatou M.
                      - generic [ref=e259]:
                        - time [ref=e260]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e261] [cursor=pointer]:
                          - /url: /admin/notifications/09ece8e8-a896-4d17-926d-1af103a8ce19
                  - listitem [ref=e266]:
                    - generic [ref=e267]:
                      - generic [ref=e268]:
                        - paragraph [ref=e269]: Nouveau filleul
                        - generic [ref=e270]: En attente
                      - paragraph [ref=e273]: Application · Fatou M.
                      - generic [ref=e274]:
                        - time [ref=e275]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e276] [cursor=pointer]:
                          - /url: /admin/notifications/08d9c98d-5a78-476c-bd3f-69fecd49213d
                  - listitem [ref=e281]:
                    - generic [ref=e282]:
                      - generic [ref=e283]:
                        - paragraph [ref=e284]: Nouveau filleul
                        - generic [ref=e285]: En attente
                      - paragraph [ref=e288]: Notification du téléphone · Fatou M.
                      - generic [ref=e289]:
                        - time [ref=e290]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e291] [cursor=pointer]:
                          - /url: /admin/notifications/0708c822-e8af-4e6c-87ca-5ba66b8bea6b
                  - listitem [ref=e296]:
                    - generic [ref=e297]:
                      - generic [ref=e298]:
                        - paragraph [ref=e299]: Commande annulée (établissement)
                        - generic [ref=e300]: En attente
                      - paragraph [ref=e303]: SMS · Mariama N.
                      - generic [ref=e304]:
                        - time [ref=e305]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e306] [cursor=pointer]:
                          - /url: /admin/notifications/f8fe40f7-6fab-48ec-9ab4-7f0c94fe8391
                  - listitem [ref=e311]:
                    - generic [ref=e312]:
                      - generic [ref=e313]:
                        - paragraph [ref=e314]: Commande annulée
                        - generic [ref=e315]: En attente
                      - paragraph [ref=e318]: Notification du téléphone · Awa S.
                      - generic [ref=e319]:
                        - time [ref=e320]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e321] [cursor=pointer]:
                          - /url: /admin/notifications/f3cfe899-5e0d-45e1-817f-fce81072a57e
                  - listitem [ref=e326]:
                    - generic [ref=e327]:
                      - generic [ref=e328]:
                        - paragraph [ref=e329]: Commande annulée (établissement)
                        - generic [ref=e330]: Non envoyée
                      - paragraph [ref=e333]: Email · Mariama N.
                      - paragraph [ref=e334]: Adresse email non vérifiée
                      - generic [ref=e335]:
                        - time [ref=e336]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e337] [cursor=pointer]:
                          - /url: /admin/notifications/eea2b732-331f-4b00-9b35-22cce4951161
                  - listitem [ref=e342]:
                    - generic [ref=e343]:
                      - generic [ref=e344]:
                        - paragraph [ref=e345]: Commande annulée (établissement)
                        - generic [ref=e346]: Non envoyée
                      - paragraph [ref=e349]: Email · Mariama N.
                      - paragraph [ref=e350]: Adresse email non vérifiée
                      - generic [ref=e351]:
                        - time [ref=e352]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e353] [cursor=pointer]:
                          - /url: /admin/notifications/e8f17899-4ed1-46f3-8e58-6932d10d88cc
                  - listitem [ref=e358]:
                    - generic [ref=e359]:
                      - generic [ref=e360]:
                        - paragraph [ref=e361]: Commande annulée (établissement)
                        - generic [ref=e362]: En attente
                      - paragraph [ref=e365]: Application · Mariama N.
                      - generic [ref=e366]:
                        - time [ref=e367]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e368] [cursor=pointer]:
                          - /url: /admin/notifications/bdde3ae7-fbe6-40f7-b764-b4f624855d23
                  - listitem [ref=e373]:
                    - generic [ref=e374]:
                      - generic [ref=e375]:
                        - paragraph [ref=e376]: Commande annulée
                        - generic [ref=e377]: En attente
                      - paragraph [ref=e380]: SMS · Awa S.
                      - generic [ref=e381]:
                        - time [ref=e382]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e383] [cursor=pointer]:
                          - /url: /admin/notifications/bcc1e1ff-6b80-462a-8130-c5f6a6d463fd
                  - listitem [ref=e388]:
                    - generic [ref=e389]:
                      - generic [ref=e390]:
                        - paragraph [ref=e391]: Commande annulée
                        - generic [ref=e392]: En attente
                      - paragraph [ref=e395]: SMS · Awa S.
                      - generic [ref=e396]:
                        - time [ref=e397]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e398] [cursor=pointer]:
                          - /url: /admin/notifications/bb6d49cc-b68d-4261-b248-0bffc79f07b4
                  - listitem [ref=e403]:
                    - generic [ref=e404]:
                      - generic [ref=e405]:
                        - paragraph [ref=e406]: Commande annulée
                        - generic [ref=e407]: En attente
                      - paragraph [ref=e410]: Notification du téléphone · Awa S.
                      - generic [ref=e411]:
                        - time [ref=e412]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e413] [cursor=pointer]:
                          - /url: /admin/notifications/b2b9edfa-4a4d-45fa-9b0a-b045c9739ca7
                  - listitem [ref=e418]:
                    - generic [ref=e419]:
                      - generic [ref=e420]:
                        - paragraph [ref=e421]: Commande annulée (établissement)
                        - generic [ref=e422]: Non envoyée
                      - paragraph [ref=e425]: Email · Mariama N.
                      - paragraph [ref=e426]: Adresse email non vérifiée
                      - generic [ref=e427]:
                        - time [ref=e428]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e429] [cursor=pointer]:
                          - /url: /admin/notifications/aef2e0ce-43b6-4450-a2d6-9821ce57a59d
                  - listitem [ref=e434]:
                    - generic [ref=e435]:
                      - generic [ref=e436]:
                        - paragraph [ref=e437]: Commande annulée
                        - generic [ref=e438]: En attente
                      - paragraph [ref=e441]: Application · Awa S.
                      - generic [ref=e442]:
                        - time [ref=e443]: mer. 16 déc. 2026 à 14:52
                        - link "Voir le détail" [ref=e444] [cursor=pointer]:
                          - /url: /admin/notifications/ab646840-f334-41d3-b19e-535714bfaca8
                - navigation "Pages des notifications" [ref=e449]:
                  - button "Précédent" [disabled] [ref=e450]
                  - paragraph [ref=e455]: Page 1 sur 208
                  - button "Suivant" [ref=e456] [cursor=pointer]
          - region [ref=e461]:
            - generic [ref=e462]:
              - heading "Par jour et par canal" [level=2] [ref=e463]
              - paragraph [ref=e464]: 14 derniers jours, heure de Dakar.
            - list "Notifications par jour et par canal" [ref=e466]:
              - listitem [ref=e467]:
                - generic [ref=e468]: 16 déc. 2026 · Email
                - generic [ref=e469]:
                  - term [ref=e470]: Jour
                  - definition [ref=e471]: 16 déc. 2026
                  - term [ref=e472]: Canal
                  - definition [ref=e473]: Email
                  - term [ref=e474]: Envoyées
                  - definition [ref=e475]: "0"
                  - term [ref=e476]: En échec
                  - definition [ref=e477]: "0"
                  - term [ref=e478]: Non envoyées
                  - definition [ref=e479]: 1 082
                  - term [ref=e480]: Incertaines
                  - definition [ref=e481]: "0"
                  - term [ref=e482]: Annulées
                  - definition [ref=e483]: "0"
              - listitem [ref=e484]:
                - generic [ref=e485]: 16 déc. 2026 · Application
                - generic [ref=e486]:
                  - term [ref=e487]: Jour
                  - definition [ref=e488]: 16 déc. 2026
                  - term [ref=e489]: Canal
                  - definition [ref=e490]: Application
                  - term [ref=e491]: Envoyées
                  - definition [ref=e492]: "401"
                  - term [ref=e493]: En échec
                  - definition [ref=e494]: "0"
                  - term [ref=e495]: Non envoyées
                  - definition [ref=e496]: "0"
                  - term [ref=e497]: Incertaines
                  - definition [ref=e498]: "0"
                  - term [ref=e499]: Annulées
                  - definition [ref=e500]: "3"
              - listitem [ref=e501]:
                - generic [ref=e502]: 16 déc. 2026 · Notification du téléphone
                - generic [ref=e503]:
                  - term [ref=e504]: Jour
                  - definition [ref=e505]: 16 déc. 2026
                  - term [ref=e506]: Canal
                  - definition [ref=e507]: Notification du téléphone
                  - term [ref=e508]: Envoyées
                  - definition [ref=e509]: "0"
                  - term [ref=e510]: En échec
                  - definition [ref=e511]: "0"
                  - term [ref=e512]: Non envoyées
                  - definition [ref=e513]: "401"
                  - term [ref=e514]: Incertaines
                  - definition [ref=e515]: "0"
                  - term [ref=e516]: Annulées
                  - definition [ref=e517]: "3"
              - listitem [ref=e518]:
                - generic [ref=e519]: 16 déc. 2026 · SMS
                - generic [ref=e520]:
                  - term [ref=e521]: Jour
                  - definition [ref=e522]: 16 déc. 2026
                  - term [ref=e523]: Canal
                  - definition [ref=e524]: SMS
                  - term [ref=e525]: Envoyées
                  - definition [ref=e526]: "264"
                  - term [ref=e527]: En échec
                  - definition [ref=e528]: "1"
                  - term [ref=e529]: Non envoyées
                  - definition [ref=e530]: "0"
                  - term [ref=e531]: Incertaines
                  - definition [ref=e532]: "1"
                  - term [ref=e533]: Annulées
                  - definition [ref=e534]: "3"
    - navigation "Navigation rapide":
      - generic [ref=e535]:
        - link "Accueil" [ref=e536] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e543] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e547]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de admin-notifications__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```