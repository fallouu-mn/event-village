# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> notifications — Notifications du client
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de notifications__mobile__sombre.png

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
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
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
              - heading "Notifications" [level=1] [ref=e41]
              - paragraph [ref=e42]: "Billets, rappels, paiements et changements d’événement : ce qui concerne votre compte, mis à jour en direct."
            - generic [ref=e43]:
              - button "Tout marquer comme lu" [ref=e44] [cursor=pointer]
              - link "Préférences" [ref=e50] [cursor=pointer]:
                - /url: /profile/notifications
          - tablist "Filtrer mes notifications" [ref=e58]:
            - tab "Toutes" [selected] [ref=e59] [cursor=pointer]
            - tab "Non lues , 13" [ref=e61] [cursor=pointer]:
              - generic [ref=e62]: Non lues
              - generic [ref=e63]:
                - generic [ref=e64]: ","
                - text: "13"
            - tab "Événements" [ref=e65] [cursor=pointer]
            - tab "Billets" [ref=e67] [cursor=pointer]
            - tab "Paiements et remboursements" [ref=e69] [cursor=pointer]
            - tab "Réservations et commandes" [ref=e71] [cursor=pointer]
            - tab "Compte" [ref=e73] [cursor=pointer]
            - tab "Alertes" [ref=e75] [cursor=pointer]
            - tab "Informations" [ref=e77] [cursor=pointer]
          - tabpanel "Toutes" [ref=e79]:
            - list [ref=e80]:
              - listitem [ref=e81]:
                - generic [ref=e87]:
                  - generic [ref=e88]:
                    - heading "Demande envoyée" [level=2] [ref=e89]
                    - generic [ref=e90]: Non lue
                  - generic [ref=e92]: Réservation de table
                  - paragraph [ref=e94]: "Votre demande de table chez « Le Petit Jardin » le dim. 13 déc. 2026 à 21:00 pour 4 personnes est envoyée. L’établissement répond avant 18 h 56 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                  - paragraph [ref=e95]:
                    - time [ref=e96]: Il y a 9 min
                - generic [ref=e97]:
                  - button "Marquer comme lue" [ref=e98] [cursor=pointer]
                  - link "Voir le détail" [ref=e104] [cursor=pointer]:
                    - /url: /tables/reservations/8c05512b-e21b-4953-9a33-1f1978509aa0
              - listitem [ref=e109]:
                - generic [ref=e115]:
                  - generic [ref=e116]:
                    - heading "Demande envoyée" [level=2] [ref=e117]
                    - generic [ref=e118]: Non lue
                  - generic [ref=e120]: Réservation de table
                  - paragraph [ref=e122]: "Votre demande de table chez « Le Petit Jardin » le mar. 15 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 18 h 56 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                  - paragraph [ref=e123]:
                    - time [ref=e124]: Il y a 9 min
                - generic [ref=e125]:
                  - button "Marquer comme lue" [ref=e126] [cursor=pointer]
                  - link "Voir le détail" [ref=e132] [cursor=pointer]:
                    - /url: /tables/reservations/36fb6a99-0305-4dfc-9dc1-a9a49ec02bd4
              - listitem [ref=e137]:
                - generic [ref=e143]:
                  - generic [ref=e144]:
                    - heading "Table réservée" [level=2] [ref=e145]
                    - generic [ref=e146]: Non lue
                  - generic [ref=e148]: Réservation de table
                  - paragraph [ref=e150]: Votre table chez « Le Petit Jardin » est réservée le dim. 13 déc. 2026 à 21:00 pour 4 personnes. Elle vous est gardée jusqu’à 21 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
                  - paragraph [ref=e151]:
                    - time [ref=e152]: Il y a 9 min
                - generic [ref=e153]:
                  - button "Marquer comme lue" [ref=e154] [cursor=pointer]
                  - link "Voir le détail" [ref=e160] [cursor=pointer]:
                    - /url: /tables/reservations/8c05512b-e21b-4953-9a33-1f1978509aa0
              - listitem [ref=e165]:
                - generic [ref=e171]:
                  - generic [ref=e172]:
                    - heading "Réservation demandée" [level=2] [ref=e173]
                    - generic [ref=e174]: Non lue
                  - generic [ref=e176]: Réservation de salle
                  - paragraph [ref=e178]: "Votre demande pour « Salle des Fromagers » le mer. 6 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 17:11 pour garder la date : sans paiement, elle sera libérée."
                  - paragraph [ref=e179]:
                    - time [ref=e180]: Il y a 9 min
                - generic [ref=e181]:
                  - button "Marquer comme lue" [ref=e182] [cursor=pointer]
                  - link "Voir le détail" [ref=e188] [cursor=pointer]:
                    - /url: /halls/reservations/2958b2c4-d02a-4c90-b7f9-ae1da3e3aeb6
              - listitem [ref=e193]:
                - generic [ref=e198]:
                  - generic [ref=e199]:
                    - heading "Un billet vous est transféré" [level=2] [ref=e200]
                    - generic [ref=e201]: Non lue
                  - generic [ref=e203]: Transfert de billet
                  - paragraph [ref=e205]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le mar. 15 déc. 2026 à 16:56.
                  - paragraph [ref=e206]:
                    - time [ref=e207]: Il y a 9 min
                - generic [ref=e208]:
                  - button "Marquer comme lue" [ref=e209] [cursor=pointer]
                  - link "Voir le détail" [ref=e215] [cursor=pointer]:
                    - /url: /tickets?tab=recus#recu-8e07949b-a2fb-4f36-913e-0c5687e1d227
              - listitem [ref=e220]:
                - generic [ref=e225]:
                  - generic [ref=e226]:
                    - heading "Bienvenue" [level=2] [ref=e227]
                    - generic [ref=e228]: Non lue
                  - generic [ref=e230]: Entrée contrôlée
                  - paragraph [ref=e232]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                  - paragraph [ref=e233]:
                    - time [ref=e234]: Il y a 9 min
                - generic [ref=e235]:
                  - button "Marquer comme lue" [ref=e236] [cursor=pointer]
                  - link "Voir le détail" [ref=e242] [cursor=pointer]:
                    - /url: /events/3c15081d-7b39-4251-9855-06c007d25647
              - listitem [ref=e247]:
                - generic [ref=e253]:
                  - generic [ref=e254]:
                    - heading "Remboursement versé" [level=2] [ref=e255]
                    - generic [ref=e256]: Non lue
                  - paragraph [ref=e258]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
                  - paragraph [ref=e259]:
                    - time [ref=e260]: Il y a 9 min
                - generic [ref=e261]:
                  - button "Marquer comme lue" [ref=e262] [cursor=pointer]
                  - link "Voir le détail" [ref=e268] [cursor=pointer]:
                    - /url: /tickets/67848733-94e2-48a4-9931-434bbcf172b3
              - listitem [ref=e273]:
                - generic [ref=e280]:
                  - generic [ref=e281]:
                    - heading "Invitation de Baobab Scène" [level=2] [ref=e282]
                    - generic [ref=e283]: Non lue
                  - generic [ref=e285]: Contrôle d’accès
                  - paragraph [ref=e287]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le mer. 16 déc. 2026 à 16:56.
                  - paragraph [ref=e288]:
                    - time [ref=e289]: Il y a 9 min
                - generic [ref=e290]:
                  - button "Marquer comme lue" [ref=e291] [cursor=pointer]
                  - link "Voir le détail" [ref=e297] [cursor=pointer]:
                    - /url: /invitations#invitation-3cbe2926-f09a-43c8-9ef8-effba63a2ca2
              - listitem [ref=e302]:
                - generic [ref=e309]:
                  - generic [ref=e310]:
                    - heading "Événement annulé" [level=2] [ref=e311]
                    - generic [ref=e312]: Non lue
                  - generic [ref=e314]: Statut de l’événement
                  - paragraph [ref=e316]: « Croisière musicale vers Gorée » du dim. 13 déc. 2026 à 21:00 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
                  - paragraph [ref=e317]:
                    - time [ref=e318]: Il y a 9 min
                - generic [ref=e319]:
                  - button "Marquer comme lue" [ref=e320] [cursor=pointer]
                  - link "Voir le détail" [ref=e326] [cursor=pointer]:
                    - /url: /tickets/67848733-94e2-48a4-9931-434bbcf172b3
              - listitem [ref=e331]:
                - generic [ref=e336]:
                  - generic [ref=e337]:
                    - heading "Bienvenue" [level=2] [ref=e338]
                    - generic [ref=e339]: Non lue
                  - generic [ref=e341]: Entrée contrôlée
                  - paragraph [ref=e343]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                  - paragraph [ref=e344]:
                    - time [ref=e345]: Il y a 9 min
                - generic [ref=e346]:
                  - button "Marquer comme lue" [ref=e347] [cursor=pointer]
                  - link "Voir le détail" [ref=e353] [cursor=pointer]:
                    - /url: /events/0374d441-b328-4498-a767-afa6c94d02d9
              - listitem [ref=e358]:
                - generic [ref=e363]:
                  - generic [ref=e364]:
                    - heading "Achat confirmé" [level=2] [ref=e365]
                    - generic [ref=e366]: Non lue
                  - generic [ref=e368]: Billet
                  - paragraph [ref=e370]: "1 billet pour « Concert des Lumières de Gorée » le lun. 14 déc. 2026 à 13:00. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e371]:
                    - time [ref=e372]: Il y a 9 min
                - generic [ref=e373]:
                  - button "Marquer comme lue" [ref=e374] [cursor=pointer]
                  - link "Voir le détail" [ref=e380] [cursor=pointer]:
                    - /url: /tickets/ac532c8b-f133-4f13-8e8f-addbabfbeccd
              - listitem [ref=e385]:
                - generic [ref=e390]:
                  - generic [ref=e391]:
                    - heading "Achat confirmé" [level=2] [ref=e392]
                    - generic [ref=e393]: Non lue
                  - generic [ref=e395]: Billet
                  - paragraph [ref=e397]: "1 billet pour « Brunch électro des Almadies » le dim. 13 déc. 2026 à 18:00. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e398]:
                    - time [ref=e399]: Il y a 9 min
                - generic [ref=e400]:
                  - button "Marquer comme lue" [ref=e401] [cursor=pointer]
                  - link "Voir le détail" [ref=e407] [cursor=pointer]:
                    - /url: /tickets/0374d441-b328-4498-a767-afa6c94d02d9
              - listitem [ref=e412]:
                - generic [ref=e417]:
                  - generic [ref=e418]:
                    - heading "Achat confirmé" [level=2] [ref=e419]
                    - generic [ref=e420]: Non lue
                  - generic [ref=e422]: Billet
                  - paragraph [ref=e424]: "1 billet pour « Festival Jazz sur le Fleuve » le ven. 25 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e425]:
                    - time [ref=e426]: Il y a 9 min
                - generic [ref=e427]:
                  - button "Marquer comme lue" [ref=e428] [cursor=pointer]
                  - link "Voir le détail" [ref=e434] [cursor=pointer]:
                    - /url: /tickets/3dbe41d4-da48-492d-baf8-a5b3ae5bc8cc
              - listitem [ref=e439]:
                - generic [ref=e444]:
                  - heading "Achat confirmé" [level=2] [ref=e446]
                  - generic [ref=e447]: Billet
                  - paragraph [ref=e449]: "2 billets pour « Nuit du Sabar — édition d’automne » le dim. 13 déc. 2026 à 17:45. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e450]:
                    - time [ref=e451]: Il y a 9 min
                - link "Voir le détail" [ref=e453] [cursor=pointer]:
                  - /url: /tickets/3c15081d-7b39-4251-9855-06c007d25647
              - listitem [ref=e458]:
                - generic [ref=e463]:
                  - heading "Achat confirmé" [level=2] [ref=e465]
                  - generic [ref=e466]: Billet
                  - paragraph [ref=e468]: "1 billet pour « Croisière musicale vers Gorée » le dim. 13 déc. 2026 à 21:00. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e469]:
                    - time [ref=e470]: Il y a 9 min
                - link "Voir le détail" [ref=e472] [cursor=pointer]:
                  - /url: /tickets/67848733-94e2-48a4-9931-434bbcf172b3
    - navigation "Navigation rapide":
      - generic [ref=e477]:
        - link "Accueil" [ref=e479] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e485] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e491] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e496] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e501]: "13"
          - generic [ref=e502]:
            - text: Notifications
            - generic [ref=e503]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e504] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e511]:
    - heading "Pied de page" [level=2] [ref=e512]
    - generic [ref=e513]:
      - generic [ref=e514]:
        - paragraph [ref=e515]: Event Village
        - paragraph [ref=e516]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e517]:
        - paragraph [ref=e518]: Sortir
        - list [ref=e519]:
          - listitem [ref=e520]:
            - link "Explorer les événements" [ref=e521] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e522]:
            - link "Aujourd’hui" [ref=e523] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e524]:
            - link "Ce week-end" [ref=e525] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e526]:
            - link "Événements gratuits" [ref=e527] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e528]:
        - paragraph [ref=e529]: Services
        - list [ref=e530]:
          - listitem [ref=e531]:
            - link "Billetterie" [ref=e532] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e533]:
            - link "Salles de fête" [ref=e534] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e535]:
            - link "Restaurants et tables" [ref=e536] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e537]:
        - paragraph [ref=e538]: Mon compte
        - list [ref=e539]:
          - listitem [ref=e540]:
            - link "Mes billets" [ref=e541] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e542]:
            - link "Mes commandes" [ref=e543] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e544]:
            - link "Notifications" [ref=e545] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e546]:
            - link "Mon profil" [ref=e547] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e548]:
        - paragraph [ref=e549]: Professionnels
        - list [ref=e550]:
          - listitem [ref=e551]:
            - link "Vendre mes billets" [ref=e552] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e553]:
            - link "Proposer ma salle ou mon restaurant" [ref=e554] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e555]:
        - paragraph [ref=e556]: Event Village
        - list [ref=e557]:
          - listitem [ref=e558]:
            - link "Aide et contact" [ref=e559] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e560]:
            - link "Conditions générales" [ref=e561] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e562]:
            - link "Confidentialité" [ref=e563] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e564]:
            - link "Mentions légales" [ref=e565] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e566]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e567]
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
      |                                                                   ^ Error: contrôles bloquants de notifications__mobile__sombre.png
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