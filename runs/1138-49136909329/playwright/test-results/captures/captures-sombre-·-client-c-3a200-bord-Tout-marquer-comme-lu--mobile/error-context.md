# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> cloche-ouverte — Cloche ouverte (non lues d’abord, Tout marquer comme lu)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de cloche-ouverte__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [expanded] [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e36]:
            - generic [ref=e37]:
              - status [ref=e39]: En direct
              - heading "Mes billets" [level=1] [ref=e41]
              - paragraph [ref=e42]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
            - generic [ref=e43]:
              - link "Mes billets sans réseau" [ref=e44] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e52] [cursor=pointer]
              - link "Réserver un billet" [ref=e58] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e65]:
            - tab "À venir" [ref=e66] [cursor=pointer]
            - tab "Tous mes billets" [ref=e68] [cursor=pointer]
            - tab "Historique" [ref=e70] [cursor=pointer]
            - tab "Billets reçus , 1" [selected] [ref=e72] [cursor=pointer]:
              - generic [ref=e73]: Billets reçus
              - generic [ref=e74]:
                - generic [ref=e75]: ","
                - text: "1"
          - tabpanel "Billets reçus , 1" [ref=e76]:
            - list [ref=e78]:
              - listitem [ref=e79]:
                - article [ref=e80]:
                  - generic [ref=e85]:
                    - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e86]
                    - paragraph [ref=e87]: Envoyé par Marième N.
                  - generic [ref=e91]:
                    - generic [ref=e92]:
                      - term [ref=e93]: Date
                      - definition [ref=e94]:
                        - generic [ref=e99]: ven. 25 déc. 2026 à 18:00
                    - generic [ref=e100]:
                      - term [ref=e101]: Lieu
                      - definition [ref=e102]:
                        - generic [ref=e106]: Quai des Pêcheurs, Saint-Louis
                    - generic [ref=e107]:
                      - term [ref=e108]: Billet
                      - definition [ref=e109]:
                        - generic [ref=e112]: Pass soirée · 7 500 F CFA
                    - generic [ref=e113]:
                      - term [ref=e114]: Délai
                      - definition [ref=e115]:
                        - generic [ref=e119]: À accepter avant le mar. 15 déc. 2026 à 16:56
                  - generic [ref=e120]:
                    - button "Accepter le billet" [ref=e121] [cursor=pointer]
                    - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e128] [cursor=pointer]:
                      - generic [ref=e133]: Refuser
          - status [ref=e134]
    - navigation "Navigation rapide":
      - generic [ref=e135]:
        - link "Accueil" [ref=e137] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e143] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e149] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e154] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e159]: "13"
          - generic [ref=e160]:
            - text: Notifications
            - generic [ref=e161]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e162] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e169]:
    - heading "Pied de page" [level=2] [ref=e170]
    - generic [ref=e171]:
      - generic [ref=e172]:
        - paragraph [ref=e173]: Event Village
        - paragraph [ref=e174]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e175]:
        - paragraph [ref=e176]: Sortir
        - list [ref=e177]:
          - listitem [ref=e178]:
            - link "Explorer les événements" [ref=e179] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e180]:
            - link "Aujourd’hui" [ref=e181] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e182]:
            - link "Ce week-end" [ref=e183] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e184]:
            - link "Événements gratuits" [ref=e185] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e186]:
        - paragraph [ref=e187]: Services
        - list [ref=e188]:
          - listitem [ref=e189]:
            - link "Billetterie" [ref=e190] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e191]:
            - link "Salles de fête" [ref=e192] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e193]:
            - link "Restaurants et tables" [ref=e194] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e195]:
        - paragraph [ref=e196]: Mon compte
        - list [ref=e197]:
          - listitem [ref=e198]:
            - link "Mes billets" [ref=e199] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e200]:
            - link "Mes commandes" [ref=e201] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e202]:
            - link "Notifications" [ref=e203] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e204]:
            - link "Mon profil" [ref=e205] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e206]:
        - paragraph [ref=e207]: Professionnels
        - list [ref=e208]:
          - listitem [ref=e209]:
            - link "Vendre mes billets" [ref=e210] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e211]:
            - link "Proposer ma salle ou mon restaurant" [ref=e212] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e213]:
        - paragraph [ref=e214]: Event Village
        - list [ref=e215]:
          - listitem [ref=e216]:
            - link "Aide et contact" [ref=e217] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e218]:
            - link "Conditions générales" [ref=e219] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e220]:
            - link "Confidentialité" [ref=e221] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e222]:
            - link "Mentions légales" [ref=e223] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e224]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e225]: Mes billets
  - dialog [ref=e226]:
    - generic [ref=e229]:
      - heading "Notifications" [level=2] [ref=e230]
      - button "Fermer les notifications" [active] [ref=e231] [cursor=pointer]
    - button "Tout marquer comme lu" [ref=e237] [cursor=pointer]
    - group "Filtrer les notifications" [ref=e241]:
      - button "Toutes" [pressed] [ref=e242] [cursor=pointer]
      - button "Non lues (13)" [ref=e243] [cursor=pointer]
    - region "Aujourd’hui" [ref=e245]:
      - heading "Aujourd’hui" [level=3] [ref=e246]
      - list [ref=e247]:
        - listitem [ref=e248]:
          - 'button "Non lue : Demande envoyée Il y a 9 min Réservation de table Votre demande de table chez « Le Petit Jardin » le dim. 13 déc. 2026 à 21:00 pour 4 personnes est envoyée. L’établissement répond avant 18 h 56 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e249] [cursor=pointer]':
            - generic [ref=e254]:
              - generic [ref=e255]:
                - generic [ref=e256]:
                  - generic [ref=e257]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e258]: Il y a 9 min
              - generic [ref=e259]: Réservation de table
              - generic [ref=e262]: "Votre demande de table chez « Le Petit Jardin » le dim. 13 déc. 2026 à 21:00 pour 4 personnes est envoyée. L’établissement répond avant 18 h 56 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e263]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e266] [cursor=pointer]'
        - listitem [ref=e270]:
          - 'button "Non lue : Demande envoyée Il y a 9 min Réservation de table Votre demande de table chez « Le Petit Jardin » le mar. 15 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 18 h 56 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e271] [cursor=pointer]':
            - generic [ref=e276]:
              - generic [ref=e277]:
                - generic [ref=e278]:
                  - generic [ref=e279]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e280]: Il y a 9 min
              - generic [ref=e281]: Réservation de table
              - generic [ref=e284]: "Votre demande de table chez « Le Petit Jardin » le mar. 15 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 18 h 56 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e285]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e288] [cursor=pointer]'
        - listitem [ref=e292]:
          - 'button "Non lue : Table réservée Il y a 9 min Réservation de table Votre table chez « Le Petit Jardin » est réservée le dim. 13 déc. 2026 à 21:00 pour 4 personnes. Elle vous est gardée jusqu’à 21 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table. Consulter" [ref=e293] [cursor=pointer]':
            - generic [ref=e298]:
              - generic [ref=e299]:
                - generic [ref=e300]:
                  - generic [ref=e301]: "Non lue :"
                  - text: Table réservée
                - time [ref=e302]: Il y a 9 min
              - generic [ref=e303]: Réservation de table
              - generic [ref=e306]: Votre table chez « Le Petit Jardin » est réservée le dim. 13 déc. 2026 à 21:00 pour 4 personnes. Elle vous est gardée jusqu’à 21 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
              - generic [ref=e307]: Consulter
          - 'button "Marquer comme lue : Table réservée" [ref=e310] [cursor=pointer]'
        - listitem [ref=e314]:
          - 'button "Non lue : Réservation demandée Il y a 9 min Réservation de salle Votre demande pour « Salle des Fromagers » le mer. 6 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 17:11 pour garder la date : sans paiement, elle sera libérée. Consulter" [ref=e315] [cursor=pointer]':
            - generic [ref=e320]:
              - generic [ref=e321]:
                - generic [ref=e322]:
                  - generic [ref=e323]: "Non lue :"
                  - text: Réservation demandée
                - time [ref=e324]: Il y a 9 min
              - generic [ref=e325]: Réservation de salle
              - generic [ref=e328]: "Votre demande pour « Salle des Fromagers » le mer. 6 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 17:11 pour garder la date : sans paiement, elle sera libérée."
              - generic [ref=e329]: Consulter
          - 'button "Marquer comme lue : Réservation demandée" [ref=e332] [cursor=pointer]'
        - listitem [ref=e336]:
          - 'button "Non lue : Un billet vous est transféré Il y a 9 min Transfert de billet Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le mar. 15 déc. 2026 à 16:56. Consulter" [ref=e337] [cursor=pointer]':
            - generic [ref=e341]:
              - generic [ref=e342]:
                - generic [ref=e343]:
                  - generic [ref=e344]: "Non lue :"
                  - text: Un billet vous est transféré
                - time [ref=e345]: Il y a 9 min
              - generic [ref=e346]: Transfert de billet
              - generic [ref=e349]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le mar. 15 déc. 2026 à 16:56.
              - generic [ref=e350]: Consulter
          - 'button "Marquer comme lue : Un billet vous est transféré" [ref=e353] [cursor=pointer]'
        - listitem [ref=e357]:
          - 'button "Non lue : Bienvenue Il y a 9 min Entrée contrôlée Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e358] [cursor=pointer]':
            - generic [ref=e362]:
              - generic [ref=e363]:
                - generic [ref=e364]:
                  - generic [ref=e365]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e366]: Il y a 9 min
              - generic [ref=e367]: Entrée contrôlée
              - generic [ref=e370]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e371]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e374] [cursor=pointer]'
        - listitem [ref=e378]:
          - 'button "Non lue : Remboursement versé Il y a 9 min 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ». Consulter" [ref=e379] [cursor=pointer]':
            - generic [ref=e384]:
              - generic [ref=e385]:
                - generic [ref=e386]:
                  - generic [ref=e387]: "Non lue :"
                  - text: Remboursement versé
                - time [ref=e388]: Il y a 9 min
              - generic [ref=e389]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
              - generic [ref=e390]: Consulter
          - 'button "Marquer comme lue : Remboursement versé" [ref=e393] [cursor=pointer]'
        - listitem [ref=e397]:
          - 'button "Non lue : Invitation de Baobab Scène Il y a 9 min Contrôle d’accès Baobab Scène vous invite à contrôler l''entrée de « Festival Jazz sur le Fleuve ». Répondez avant le mer. 16 déc. 2026 à 16:56. Consulter" [ref=e398] [cursor=pointer]':
            - generic [ref=e404]:
              - generic [ref=e405]:
                - generic [ref=e406]:
                  - generic [ref=e407]: "Non lue :"
                  - text: Invitation de Baobab Scène
                - time [ref=e408]: Il y a 9 min
              - generic [ref=e409]: Contrôle d’accès
              - generic [ref=e412]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le mer. 16 déc. 2026 à 16:56.
              - generic [ref=e413]: Consulter
          - 'button "Marquer comme lue : Invitation de Baobab Scène" [ref=e416] [cursor=pointer]'
        - listitem [ref=e420]:
          - 'button "Non lue : Événement annulé Il y a 9 min Statut de l’événement « Croisière musicale vers Gorée » du dim. 13 déc. 2026 à 21:00 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours. Consulter" [ref=e421] [cursor=pointer]':
            - generic [ref=e427]:
              - generic [ref=e428]:
                - generic [ref=e429]:
                  - generic [ref=e430]: "Non lue :"
                  - text: Événement annulé
                - time [ref=e431]: Il y a 9 min
              - generic [ref=e432]: Statut de l’événement
              - generic [ref=e435]: « Croisière musicale vers Gorée » du dim. 13 déc. 2026 à 21:00 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
              - generic [ref=e436]: Consulter
          - 'button "Marquer comme lue : Événement annulé" [ref=e439] [cursor=pointer]'
        - listitem [ref=e443]:
          - 'button "Non lue : Bienvenue Il y a 9 min Entrée contrôlée Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e444] [cursor=pointer]':
            - generic [ref=e448]:
              - generic [ref=e449]:
                - generic [ref=e450]:
                  - generic [ref=e451]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e452]: Il y a 9 min
              - generic [ref=e453]: Entrée contrôlée
              - generic [ref=e456]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e457]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e460] [cursor=pointer]'
        - listitem [ref=e464]:
          - 'button "Non lue : Achat confirmé Il y a 9 min Billet 1 billet pour « Concert des Lumières de Gorée » le lun. 14 déc. 2026 à 13:00. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e465] [cursor=pointer]':
            - generic [ref=e469]:
              - generic [ref=e470]:
                - generic [ref=e471]:
                  - generic [ref=e472]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e473]: Il y a 9 min
              - generic [ref=e474]: Billet
              - generic [ref=e477]: "1 billet pour « Concert des Lumières de Gorée » le lun. 14 déc. 2026 à 13:00. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e478]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e481] [cursor=pointer]'
        - listitem [ref=e485]:
          - 'button "Non lue : Achat confirmé Il y a 9 min Billet 1 billet pour « Brunch électro des Almadies » le dim. 13 déc. 2026 à 18:00. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e486] [cursor=pointer]':
            - generic [ref=e490]:
              - generic [ref=e491]:
                - generic [ref=e492]:
                  - generic [ref=e493]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e494]: Il y a 9 min
              - generic [ref=e495]: Billet
              - generic [ref=e498]: "1 billet pour « Brunch électro des Almadies » le dim. 13 déc. 2026 à 18:00. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e499]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e502] [cursor=pointer]'
        - listitem [ref=e506]:
          - 'button "Non lue : Achat confirmé Il y a 9 min Billet 1 billet pour « Festival Jazz sur le Fleuve » le ven. 25 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e507] [cursor=pointer]':
            - generic [ref=e511]:
              - generic [ref=e512]:
                - generic [ref=e513]:
                  - generic [ref=e514]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e515]: Il y a 9 min
              - generic [ref=e516]: Billet
              - generic [ref=e519]: "1 billet pour « Festival Jazz sur le Fleuve » le ven. 25 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e520]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e523] [cursor=pointer]'
        - listitem [ref=e527]:
          - 'button "Achat confirmé Il y a 9 min Billet 2 billets pour « Nuit du Sabar — édition d’automne » le dim. 13 déc. 2026 à 17:45. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e528] [cursor=pointer]':
            - generic [ref=e532]:
              - generic [ref=e533]:
                - generic [ref=e534]: Achat confirmé
                - time [ref=e535]: Il y a 9 min
              - generic [ref=e536]: Billet
              - generic [ref=e539]: "2 billets pour « Nuit du Sabar — édition d’automne » le dim. 13 déc. 2026 à 17:45. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e540]: Consulter
        - listitem [ref=e543]:
          - 'button "Achat confirmé Il y a 9 min Billet 1 billet pour « Croisière musicale vers Gorée » le dim. 13 déc. 2026 à 21:00. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e544] [cursor=pointer]':
            - generic [ref=e548]:
              - generic [ref=e549]:
                - generic [ref=e550]: Achat confirmé
                - time [ref=e551]: Il y a 9 min
              - generic [ref=e552]: Billet
              - generic [ref=e555]: "1 billet pour « Croisière musicale vers Gorée » le dim. 13 déc. 2026 à 21:00. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e556]: Consulter
    - generic [ref=e559]:
      - link "Voir toutes les notifications" [ref=e560] [cursor=pointer]:
        - /url: /notifications
      - link "Préférences" [ref=e561] [cursor=pointer]:
        - /url: /profile/notifications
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
      |                                                                   ^ Error: contrôles bloquants de cloche-ouverte__mobile__sombre.png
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