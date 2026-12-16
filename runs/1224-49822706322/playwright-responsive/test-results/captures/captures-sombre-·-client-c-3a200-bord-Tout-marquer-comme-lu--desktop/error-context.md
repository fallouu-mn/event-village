# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> cloche-ouverte — Cloche ouverte (non lues d’abord, Tout marquer comme lu)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de cloche-ouverte__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "Event Village, accueil" [ref=e8] [cursor=pointer]:
            - /url: /
            - generic [ref=e9]: Event Village
          - navigation "Rubriques" [ref=e14]:
            - link "Accueil" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e24]: "Rechercher :"
          - generic [ref=e25]: Artiste, lieu, salle…
        - generic [ref=e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode clair
          - button "Notifications, 13 non lues" [expanded] [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e48]:
        - generic [ref=e50]:
          - generic [ref=e51]:
            - heading "Mes billets" [level=1] [ref=e52]
            - paragraph [ref=e53]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=e54]:
            - link "Mes billets sans réseau" [ref=e55] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e63] [cursor=pointer]
            - link "Réserver un billet" [ref=e69] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e76]:
          - tab "À venir , 3" [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: À venir
            - generic [ref=e79]:
              - generic [ref=e80]: ","
              - text: "3"
          - tab "Tous mes billets , 6" [ref=e81] [cursor=pointer]:
            - generic [ref=e82]: Tous mes billets
            - generic [ref=e83]:
              - generic [ref=e84]: ","
              - text: "6"
          - tab "Historique , 3" [ref=e85] [cursor=pointer]:
            - generic [ref=e86]: Historique
            - generic [ref=e87]:
              - generic [ref=e88]: ","
              - text: "3"
          - tab "Billets reçus , 1" [selected] [ref=e89] [cursor=pointer]:
            - generic [ref=e90]: Billets reçus
            - generic [ref=e91]:
              - generic [ref=e92]: ","
              - text: "1"
        - tabpanel "Billets reçus , 1" [ref=e93]:
          - list [ref=e95]:
            - listitem [ref=e96]:
              - article [ref=e97]:
                - generic [ref=e102]:
                  - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e103]
                  - paragraph [ref=e104]: Envoyé par Marième N.
                - generic [ref=e108]:
                  - generic [ref=e109]:
                    - term [ref=e110]: Date
                    - definition [ref=e111]:
                      - generic [ref=e116]: lun. 28 déc. 2026 à 18:00
                  - generic [ref=e117]:
                    - term [ref=e118]: Lieu
                    - definition [ref=e119]:
                      - generic [ref=e123]: Quai des Pêcheurs, Saint-Louis
                  - generic [ref=e124]:
                    - term [ref=e125]: Billet
                    - definition [ref=e126]:
                      - generic [ref=e129]: Pass soirée · 7 500 F CFA
                  - generic [ref=e130]:
                    - term [ref=e131]: Délai
                    - definition [ref=e132]:
                      - generic [ref=e136]: À accepter avant le ven. 18 déc. 2026 à 14:44
                - generic [ref=e137]:
                  - button "Accepter le billet" [ref=e138] [cursor=pointer]
                  - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e145] [cursor=pointer]:
                    - generic [ref=e150]: Refuser
        - status [ref=e151]
  - contentinfo [ref=e153]:
    - heading "Pied de page" [level=2] [ref=e154]
    - generic [ref=e155]:
      - generic [ref=e156]:
        - paragraph [ref=e157]: Event Village
        - paragraph [ref=e158]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e159]:
        - paragraph [ref=e160]: Sortir
        - list [ref=e161]:
          - listitem [ref=e162]:
            - link "Explorer" [ref=e163] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e164]:
            - link "Ce week-end" [ref=e165] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e166]:
            - link "Gratuits" [ref=e167] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e168]:
        - paragraph [ref=e169]: Réserver
        - list [ref=e170]:
          - listitem [ref=e171]:
            - link "Salles de fête" [ref=e172] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e173]:
            - link "Restaurants et tables" [ref=e174] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e175]:
        - paragraph [ref=e176]: Professionnels
        - list [ref=e177]:
          - listitem [ref=e178]:
            - link "Vendre mes billets" [ref=e179] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e180]:
            - link "Proposer ma salle" [ref=e181] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e182]:
        - paragraph [ref=e183]: Aide
        - list [ref=e184]:
          - listitem [ref=e185]:
            - link "Aide et contact" [ref=e186] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e188]:
            - link "Conditions" [ref=e189] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e190]:
            - link "Confidentialité" [ref=e191] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e192]:
            - link "Mentions légales" [ref=e193] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e194]:
      - generic [ref=e195]: © Event Village 2026
  - alert [ref=e196]: Mes billets
  - dialog [ref=e198]:
    - generic [ref=e199]:
      - heading "Notifications" [level=2] [ref=e200]
      - button "Fermer les notifications" [active] [ref=e201] [cursor=pointer]
    - button "Tout marquer comme lu" [ref=e207] [cursor=pointer]
    - group "Filtrer les notifications" [ref=e211]:
      - button "Toutes" [pressed] [ref=e212] [cursor=pointer]
      - button "Non lues (13)" [ref=e213] [cursor=pointer]
    - region "Aujourd’hui" [ref=e215]:
      - heading "Aujourd’hui" [level=3] [ref=e216]
      - list [ref=e217]:
        - listitem [ref=e218]:
          - 'button "Non lue : Demande envoyée Il y a 36 min Réservation de table Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e219] [cursor=pointer]':
            - generic [ref=e226]:
              - generic [ref=e227]:
                - generic [ref=e228]:
                  - generic [ref=e229]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e230]: Il y a 36 min
              - generic [ref=e231]: Réservation de table
              - generic [ref=e234]: "Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e235]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e238] [cursor=pointer]'
        - listitem [ref=e242]:
          - 'button "Non lue : Demande envoyée Il y a 36 min Réservation de table Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e243] [cursor=pointer]':
            - generic [ref=e250]:
              - generic [ref=e251]:
                - generic [ref=e252]:
                  - generic [ref=e253]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e254]: Il y a 36 min
              - generic [ref=e255]: Réservation de table
              - generic [ref=e258]: "Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e259]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e262] [cursor=pointer]'
        - listitem [ref=e266]:
          - 'button "Non lue : Réservation demandée Il y a 36 min Réservation de salle Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée. Consulter" [ref=e267] [cursor=pointer]':
            - generic [ref=e273]:
              - generic [ref=e274]:
                - generic [ref=e275]:
                  - generic [ref=e276]: "Non lue :"
                  - text: Réservation demandée
                - time [ref=e277]: Il y a 36 min
              - generic [ref=e278]: Réservation de salle
              - generic [ref=e281]: "Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée."
              - generic [ref=e282]: Consulter
          - 'button "Marquer comme lue : Réservation demandée" [ref=e285] [cursor=pointer]'
        - listitem [ref=e289]:
          - 'button "Non lue : Table réservée Il y a 36 min Réservation de table Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table. Consulter" [ref=e290] [cursor=pointer]':
            - generic [ref=e297]:
              - generic [ref=e298]:
                - generic [ref=e299]:
                  - generic [ref=e300]: "Non lue :"
                  - text: Table réservée
                - time [ref=e301]: Il y a 36 min
              - generic [ref=e302]: Réservation de table
              - generic [ref=e305]: Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
              - generic [ref=e306]: Consulter
          - 'button "Marquer comme lue : Table réservée" [ref=e309] [cursor=pointer]'
        - listitem [ref=e313]:
          - 'button "Non lue : Bienvenue Il y a 36 min Entrée contrôlée Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e314] [cursor=pointer]':
            - generic [ref=e318]:
              - generic [ref=e319]:
                - generic [ref=e320]:
                  - generic [ref=e321]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e322]: Il y a 36 min
              - generic [ref=e323]: Entrée contrôlée
              - generic [ref=e326]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e327]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e330] [cursor=pointer]'
        - listitem [ref=e334]:
          - 'button "Non lue : Événement annulé Il y a 36 min Statut de l’événement « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours. Consulter" [ref=e335] [cursor=pointer]':
            - generic [ref=e341]:
              - generic [ref=e342]:
                - generic [ref=e343]:
                  - generic [ref=e344]: "Non lue :"
                  - text: Événement annulé
                - time [ref=e345]: Il y a 36 min
              - generic [ref=e346]: Statut de l’événement
              - generic [ref=e349]: « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
              - generic [ref=e350]: Consulter
          - 'button "Marquer comme lue : Événement annulé" [ref=e353] [cursor=pointer]'
        - listitem [ref=e357]:
          - 'button "Non lue : Bienvenue Il y a 36 min Entrée contrôlée Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e358] [cursor=pointer]':
            - generic [ref=e362]:
              - generic [ref=e363]:
                - generic [ref=e364]:
                  - generic [ref=e365]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e366]: Il y a 36 min
              - generic [ref=e367]: Entrée contrôlée
              - generic [ref=e370]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e371]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e374] [cursor=pointer]'
        - listitem [ref=e378]:
          - 'button "Non lue : Remboursement versé Il y a 36 min 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ». Consulter" [ref=e379] [cursor=pointer]':
            - generic [ref=e384]:
              - generic [ref=e385]:
                - generic [ref=e386]:
                  - generic [ref=e387]: "Non lue :"
                  - text: Remboursement versé
                - time [ref=e388]: Il y a 36 min
              - generic [ref=e389]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
              - generic [ref=e390]: Consulter
          - 'button "Marquer comme lue : Remboursement versé" [ref=e393] [cursor=pointer]'
        - listitem [ref=e397]:
          - 'button "Non lue : Achat confirmé Il y a 36 min Billet 1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e398] [cursor=pointer]':
            - generic [ref=e402]:
              - generic [ref=e403]:
                - generic [ref=e404]:
                  - generic [ref=e405]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e406]: Il y a 36 min
              - generic [ref=e407]: Billet
              - generic [ref=e410]: "1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e411]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e414] [cursor=pointer]'
        - listitem [ref=e418]:
          - 'button "Non lue : Un billet vous est transféré Il y a 36 min Transfert de billet Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44. Consulter" [ref=e419] [cursor=pointer]':
            - generic [ref=e424]:
              - generic [ref=e425]:
                - generic [ref=e426]:
                  - generic [ref=e427]: "Non lue :"
                  - text: Un billet vous est transféré
                - time [ref=e428]: Il y a 36 min
              - generic [ref=e429]: Transfert de billet
              - generic [ref=e432]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44.
              - generic [ref=e433]: Consulter
          - 'button "Marquer comme lue : Un billet vous est transféré" [ref=e436] [cursor=pointer]'
        - listitem [ref=e440]:
          - 'button "Non lue : Invitation de Baobab Scène Il y a 36 min Contrôle d’accès Baobab Scène vous invite à contrôler l''entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44. Consulter" [ref=e441] [cursor=pointer]':
            - generic [ref=e447]:
              - generic [ref=e448]:
                - generic [ref=e449]:
                  - generic [ref=e450]: "Non lue :"
                  - text: Invitation de Baobab Scène
                - time [ref=e451]: Il y a 36 min
              - generic [ref=e452]: Contrôle d’accès
              - generic [ref=e455]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44.
              - generic [ref=e456]: Consulter
          - 'button "Marquer comme lue : Invitation de Baobab Scène" [ref=e459] [cursor=pointer]'
        - listitem [ref=e463]:
          - 'button "Non lue : Achat confirmé Il y a 36 min Billet 1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e464] [cursor=pointer]':
            - generic [ref=e468]:
              - generic [ref=e469]:
                - generic [ref=e470]:
                  - generic [ref=e471]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e472]: Il y a 36 min
              - generic [ref=e473]: Billet
              - generic [ref=e476]: "1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e477]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e480] [cursor=pointer]'
        - listitem [ref=e484]:
          - 'button "Non lue : Achat confirmé Il y a 36 min Billet 2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e485] [cursor=pointer]':
            - generic [ref=e489]:
              - generic [ref=e490]:
                - generic [ref=e491]:
                  - generic [ref=e492]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e493]: Il y a 36 min
              - generic [ref=e494]: Billet
              - generic [ref=e497]: "2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e498]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e501] [cursor=pointer]'
        - listitem [ref=e505]:
          - 'button "Achat confirmé Il y a 36 min Billet 1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e506] [cursor=pointer]':
            - generic [ref=e510]:
              - generic [ref=e511]:
                - generic [ref=e512]: Achat confirmé
                - time [ref=e513]: Il y a 36 min
              - generic [ref=e514]: Billet
              - generic [ref=e517]: "1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e518]: Consulter
        - listitem [ref=e521]:
          - 'button "Achat confirmé Il y a 36 min Billet 1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e522] [cursor=pointer]':
            - generic [ref=e526]:
              - generic [ref=e527]:
                - generic [ref=e528]: Achat confirmé
                - time [ref=e529]: Il y a 36 min
              - generic [ref=e530]: Billet
              - generic [ref=e533]: "1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e534]: Consulter
    - generic [ref=e537]:
      - link "Voir toutes les notifications" [ref=e538] [cursor=pointer]:
        - /url: /notifications
      - link "Préférences" [ref=e539] [cursor=pointer]:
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
      |                                                                   ^ Error: contrôles bloquants de cloche-ouverte__ordinateur__sombre.png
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