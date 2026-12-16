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
+ Received  + 4

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications, 13 non lues" [expanded] [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e44]:
          - generic [ref=e46]:
            - generic [ref=e47]:
              - heading "Mes billets" [level=1] [ref=e48]
              - paragraph [ref=e49]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e50]:
              - link "Mes billets sans réseau" [ref=e51] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e59] [cursor=pointer]
              - link "Réserver un billet" [ref=e65] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e72]:
            - tab "À venir , 3" [ref=e73] [cursor=pointer]:
              - generic [ref=e74]: À venir
              - generic [ref=e75]:
                - generic [ref=e76]: ","
                - text: "3"
            - tab "Tous mes billets , 6" [ref=e77] [cursor=pointer]:
              - generic [ref=e78]: Tous mes billets
              - generic [ref=e79]:
                - generic [ref=e80]: ","
                - text: "6"
            - tab "Historique , 3" [ref=e81] [cursor=pointer]:
              - generic [ref=e82]: Historique
              - generic [ref=e83]:
                - generic [ref=e84]: ","
                - text: "3"
            - tab "Billets reçus , 1" [selected] [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: Billets reçus
              - generic [ref=e87]:
                - generic [ref=e88]: ","
                - text: "1"
          - tabpanel "Billets reçus , 1" [ref=e89]:
            - list [ref=e91]:
              - listitem [ref=e92]:
                - article [ref=e93]:
                  - generic [ref=e98]:
                    - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e99]
                    - paragraph [ref=e100]: Envoyé par Marième N.
                  - generic [ref=e104]:
                    - generic [ref=e105]:
                      - term [ref=e106]: Date
                      - definition [ref=e107]:
                        - generic [ref=e112]: lun. 28 déc. 2026 à 18:00
                    - generic [ref=e113]:
                      - term [ref=e114]: Lieu
                      - definition [ref=e115]:
                        - generic [ref=e119]: Quai des Pêcheurs, Saint-Louis
                    - generic [ref=e120]:
                      - term [ref=e121]: Billet
                      - definition [ref=e122]:
                        - generic [ref=e125]: Pass soirée · 7 500 F CFA
                    - generic [ref=e126]:
                      - term [ref=e127]: Délai
                      - definition [ref=e128]:
                        - generic [ref=e132]: À accepter avant le ven. 18 déc. 2026 à 14:44
                  - generic [ref=e133]:
                    - button "Accepter le billet" [ref=e134] [cursor=pointer]
                    - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e141] [cursor=pointer]:
                      - generic [ref=e146]: Refuser
          - status [ref=e147]
    - navigation "Navigation rapide":
      - generic [ref=e148]:
        - link "Accueil" [ref=e149] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e154] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e159] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e163] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e167] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e173]:
    - heading "Pied de page" [level=2] [ref=e174]
    - navigation "Aide" [ref=e176]:
      - list [ref=e177]:
        - listitem [ref=e178]:
          - link "Aide" [ref=e179] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e181]:
          - link "Conditions" [ref=e182] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e183]:
          - link "Confidentialité" [ref=e184] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e185]:
          - link "Mentions légales" [ref=e186] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e187]:
      - generic [ref=e188]: © Event Village 2026
  - alert [ref=e189]
  - dialog [ref=e190]:
    - generic [ref=e193]:
      - heading "Notifications" [level=2] [ref=e194]
      - button "Fermer les notifications" [active] [ref=e195] [cursor=pointer]
    - button "Tout marquer comme lu" [ref=e201] [cursor=pointer]
    - group "Filtrer les notifications" [ref=e205]:
      - button "Toutes" [pressed] [ref=e206] [cursor=pointer]
      - button "Non lues (13)" [ref=e207] [cursor=pointer]
    - region "Aujourd’hui" [ref=e209]:
      - heading "Aujourd’hui" [level=3] [ref=e210]
      - list [ref=e211]:
        - listitem [ref=e212]:
          - 'button "Non lue : Demande envoyée Il y a 26 min Réservation de table Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e213] [cursor=pointer]':
            - generic [ref=e220]:
              - generic [ref=e221]:
                - generic [ref=e222]:
                  - generic [ref=e223]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e224]: Il y a 26 min
              - generic [ref=e225]: Réservation de table
              - generic [ref=e228]: "Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e229]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e232] [cursor=pointer]'
        - listitem [ref=e236]:
          - 'button "Non lue : Demande envoyée Il y a 26 min Réservation de table Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e237] [cursor=pointer]':
            - generic [ref=e244]:
              - generic [ref=e245]:
                - generic [ref=e246]:
                  - generic [ref=e247]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e248]: Il y a 26 min
              - generic [ref=e249]: Réservation de table
              - generic [ref=e252]: "Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e253]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e256] [cursor=pointer]'
        - listitem [ref=e260]:
          - 'button "Non lue : Réservation demandée Il y a 26 min Réservation de salle Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée. Consulter" [ref=e261] [cursor=pointer]':
            - generic [ref=e267]:
              - generic [ref=e268]:
                - generic [ref=e269]:
                  - generic [ref=e270]: "Non lue :"
                  - text: Réservation demandée
                - time [ref=e271]: Il y a 26 min
              - generic [ref=e272]: Réservation de salle
              - generic [ref=e275]: "Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée."
              - generic [ref=e276]: Consulter
          - 'button "Marquer comme lue : Réservation demandée" [ref=e279] [cursor=pointer]'
        - listitem [ref=e283]:
          - 'button "Non lue : Table réservée Il y a 26 min Réservation de table Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table. Consulter" [ref=e284] [cursor=pointer]':
            - generic [ref=e291]:
              - generic [ref=e292]:
                - generic [ref=e293]:
                  - generic [ref=e294]: "Non lue :"
                  - text: Table réservée
                - time [ref=e295]: Il y a 26 min
              - generic [ref=e296]: Réservation de table
              - generic [ref=e299]: Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
              - generic [ref=e300]: Consulter
          - 'button "Marquer comme lue : Table réservée" [ref=e303] [cursor=pointer]'
        - listitem [ref=e307]:
          - 'button "Non lue : Bienvenue Il y a 26 min Entrée contrôlée Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e308] [cursor=pointer]':
            - generic [ref=e312]:
              - generic [ref=e313]:
                - generic [ref=e314]:
                  - generic [ref=e315]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e316]: Il y a 26 min
              - generic [ref=e317]: Entrée contrôlée
              - generic [ref=e320]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e321]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e324] [cursor=pointer]'
        - listitem [ref=e328]:
          - 'button "Non lue : Événement annulé Il y a 26 min Statut de l’événement « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours. Consulter" [ref=e329] [cursor=pointer]':
            - generic [ref=e335]:
              - generic [ref=e336]:
                - generic [ref=e337]:
                  - generic [ref=e338]: "Non lue :"
                  - text: Événement annulé
                - time [ref=e339]: Il y a 26 min
              - generic [ref=e340]: Statut de l’événement
              - generic [ref=e343]: « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
              - generic [ref=e344]: Consulter
          - 'button "Marquer comme lue : Événement annulé" [ref=e347] [cursor=pointer]'
        - listitem [ref=e351]:
          - 'button "Non lue : Bienvenue Il y a 26 min Entrée contrôlée Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e352] [cursor=pointer]':
            - generic [ref=e356]:
              - generic [ref=e357]:
                - generic [ref=e358]:
                  - generic [ref=e359]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e360]: Il y a 26 min
              - generic [ref=e361]: Entrée contrôlée
              - generic [ref=e364]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e365]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e368] [cursor=pointer]'
        - listitem [ref=e372]:
          - 'button "Non lue : Remboursement versé Il y a 26 min 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ». Consulter" [ref=e373] [cursor=pointer]':
            - generic [ref=e378]:
              - generic [ref=e379]:
                - generic [ref=e380]:
                  - generic [ref=e381]: "Non lue :"
                  - text: Remboursement versé
                - time [ref=e382]: Il y a 26 min
              - generic [ref=e383]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
              - generic [ref=e384]: Consulter
          - 'button "Marquer comme lue : Remboursement versé" [ref=e387] [cursor=pointer]'
        - listitem [ref=e391]:
          - 'button "Non lue : Achat confirmé Il y a 26 min Billet 1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e392] [cursor=pointer]':
            - generic [ref=e396]:
              - generic [ref=e397]:
                - generic [ref=e398]:
                  - generic [ref=e399]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e400]: Il y a 26 min
              - generic [ref=e401]: Billet
              - generic [ref=e404]: "1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e405]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e408] [cursor=pointer]'
        - listitem [ref=e412]:
          - 'button "Non lue : Un billet vous est transféré Il y a 26 min Transfert de billet Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44. Consulter" [ref=e413] [cursor=pointer]':
            - generic [ref=e418]:
              - generic [ref=e419]:
                - generic [ref=e420]:
                  - generic [ref=e421]: "Non lue :"
                  - text: Un billet vous est transféré
                - time [ref=e422]: Il y a 26 min
              - generic [ref=e423]: Transfert de billet
              - generic [ref=e426]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44.
              - generic [ref=e427]: Consulter
          - 'button "Marquer comme lue : Un billet vous est transféré" [ref=e430] [cursor=pointer]'
        - listitem [ref=e434]:
          - 'button "Non lue : Invitation de Baobab Scène Il y a 26 min Contrôle d’accès Baobab Scène vous invite à contrôler l''entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44. Consulter" [ref=e435] [cursor=pointer]':
            - generic [ref=e441]:
              - generic [ref=e442]:
                - generic [ref=e443]:
                  - generic [ref=e444]: "Non lue :"
                  - text: Invitation de Baobab Scène
                - time [ref=e445]: Il y a 26 min
              - generic [ref=e446]: Contrôle d’accès
              - generic [ref=e449]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44.
              - generic [ref=e450]: Consulter
          - 'button "Marquer comme lue : Invitation de Baobab Scène" [ref=e453] [cursor=pointer]'
        - listitem [ref=e457]:
          - 'button "Non lue : Achat confirmé Il y a 26 min Billet 1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e458] [cursor=pointer]':
            - generic [ref=e462]:
              - generic [ref=e463]:
                - generic [ref=e464]:
                  - generic [ref=e465]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e466]: Il y a 26 min
              - generic [ref=e467]: Billet
              - generic [ref=e470]: "1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e471]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e474] [cursor=pointer]'
        - listitem [ref=e478]:
          - 'button "Non lue : Achat confirmé Il y a 26 min Billet 2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e479] [cursor=pointer]':
            - generic [ref=e483]:
              - generic [ref=e484]:
                - generic [ref=e485]:
                  - generic [ref=e486]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e487]: Il y a 26 min
              - generic [ref=e488]: Billet
              - generic [ref=e491]: "2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e492]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e495] [cursor=pointer]'
        - listitem [ref=e499]:
          - 'button "Achat confirmé Il y a 26 min Billet 1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e500] [cursor=pointer]':
            - generic [ref=e504]:
              - generic [ref=e505]:
                - generic [ref=e506]: Achat confirmé
                - time [ref=e507]: Il y a 26 min
              - generic [ref=e508]: Billet
              - generic [ref=e511]: "1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e512]: Consulter
        - listitem [ref=e515]:
          - 'button "Achat confirmé Il y a 26 min Billet 1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e516] [cursor=pointer]':
            - generic [ref=e520]:
              - generic [ref=e521]:
                - generic [ref=e522]: Achat confirmé
                - time [ref=e523]: Il y a 26 min
              - generic [ref=e524]: Billet
              - generic [ref=e527]: "1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e528]: Consulter
    - generic [ref=e531]:
      - link "Voir toutes les notifications" [ref=e532] [cursor=pointer]:
        - /url: /notifications
      - link "Préférences" [ref=e533] [cursor=pointer]:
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