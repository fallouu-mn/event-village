# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> notifications — Notifications du client
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de notifications__ordinateur__sombre.png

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
- generic [active] [ref=e1]:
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
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e48]:
        - generic [ref=e50]:
          - generic [ref=e51]:
            - heading "Notifications" [level=1] [ref=e52]
            - paragraph [ref=e53]: "Billets, rappels, paiements et changements d’événement : ce qui concerne votre compte, mis à jour en direct."
          - generic [ref=e54]:
            - button "Tout marquer comme lu" [ref=e55] [cursor=pointer]
            - link "Préférences" [ref=e61] [cursor=pointer]:
              - /url: /profile/notifications
        - tablist "Filtrer mes notifications" [ref=e69]:
          - tab "Toutes" [selected] [ref=e70] [cursor=pointer]
          - tab "Non lues , 13" [ref=e72] [cursor=pointer]:
            - generic [ref=e73]: Non lues
            - generic [ref=e74]:
              - generic [ref=e75]: ","
              - text: "13"
          - tab "Événements" [ref=e76] [cursor=pointer]
          - tab "Billets" [ref=e78] [cursor=pointer]
          - tab "Paiements et remboursements" [ref=e80] [cursor=pointer]
          - tab "Réservations et commandes" [ref=e82] [cursor=pointer]
          - tab "Compte" [ref=e84] [cursor=pointer]
          - tab "Alertes" [ref=e86] [cursor=pointer]
          - tab "Informations" [ref=e88] [cursor=pointer]
        - tabpanel "Toutes" [ref=e90]:
          - list [ref=e91]:
            - listitem [ref=e92]:
              - generic [ref=e100]:
                - generic [ref=e101]:
                  - heading "Demande envoyée" [level=2] [ref=e102]
                  - generic [ref=e103]: Non lue
                - generic [ref=e105]: Réservation de table
                - paragraph [ref=e107]: "Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                - paragraph [ref=e108]:
                  - time [ref=e109]: Il y a 36 min
              - generic [ref=e110]:
                - button "Marquer comme lue" [ref=e111] [cursor=pointer]
                - link "Voir le détail" [ref=e117] [cursor=pointer]:
                  - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
            - listitem [ref=e122]:
              - generic [ref=e130]:
                - generic [ref=e131]:
                  - heading "Demande envoyée" [level=2] [ref=e132]
                  - generic [ref=e133]: Non lue
                - generic [ref=e135]: Réservation de table
                - paragraph [ref=e137]: "Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                - paragraph [ref=e138]:
                  - time [ref=e139]: Il y a 36 min
              - generic [ref=e140]:
                - button "Marquer comme lue" [ref=e141] [cursor=pointer]
                - link "Voir le détail" [ref=e147] [cursor=pointer]:
                  - /url: /tables/reservations/991235af-adb6-4b54-be92-b424cc8caf39
            - listitem [ref=e152]:
              - generic [ref=e159]:
                - generic [ref=e160]:
                  - heading "Réservation demandée" [level=2] [ref=e161]
                  - generic [ref=e162]: Non lue
                - generic [ref=e164]: Réservation de salle
                - paragraph [ref=e166]: "Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée."
                - paragraph [ref=e167]:
                  - time [ref=e168]: Il y a 36 min
              - generic [ref=e169]:
                - button "Marquer comme lue" [ref=e170] [cursor=pointer]
                - link "Voir le détail" [ref=e176] [cursor=pointer]:
                  - /url: /halls/reservations/2a3b0a21-6e7d-49af-9939-2c1f0b4729a3
            - listitem [ref=e181]:
              - generic [ref=e189]:
                - generic [ref=e190]:
                  - heading "Table réservée" [level=2] [ref=e191]
                  - generic [ref=e192]: Non lue
                - generic [ref=e194]: Réservation de table
                - paragraph [ref=e196]: Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
                - paragraph [ref=e197]:
                  - time [ref=e198]: Il y a 36 min
              - generic [ref=e199]:
                - button "Marquer comme lue" [ref=e200] [cursor=pointer]
                - link "Voir le détail" [ref=e206] [cursor=pointer]:
                  - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
            - listitem [ref=e211]:
              - generic [ref=e216]:
                - generic [ref=e217]:
                  - heading "Bienvenue" [level=2] [ref=e218]
                  - generic [ref=e219]: Non lue
                - generic [ref=e221]: Entrée contrôlée
                - paragraph [ref=e223]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                - paragraph [ref=e224]:
                  - time [ref=e225]: Il y a 36 min
              - generic [ref=e226]:
                - button "Marquer comme lue" [ref=e227] [cursor=pointer]
                - link "Voir le détail" [ref=e233] [cursor=pointer]:
                  - /url: /events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
            - listitem [ref=e238]:
              - generic [ref=e245]:
                - generic [ref=e246]:
                  - heading "Événement annulé" [level=2] [ref=e247]
                  - generic [ref=e248]: Non lue
                - generic [ref=e250]: Statut de l’événement
                - paragraph [ref=e252]: « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
                - paragraph [ref=e253]:
                  - time [ref=e254]: Il y a 36 min
              - generic [ref=e255]:
                - button "Marquer comme lue" [ref=e256] [cursor=pointer]
                - link "Voir le détail" [ref=e262] [cursor=pointer]:
                  - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
            - listitem [ref=e267]:
              - generic [ref=e272]:
                - generic [ref=e273]:
                  - heading "Bienvenue" [level=2] [ref=e274]
                  - generic [ref=e275]: Non lue
                - generic [ref=e277]: Entrée contrôlée
                - paragraph [ref=e279]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                - paragraph [ref=e280]:
                  - time [ref=e281]: Il y a 36 min
              - generic [ref=e282]:
                - button "Marquer comme lue" [ref=e283] [cursor=pointer]
                - link "Voir le détail" [ref=e289] [cursor=pointer]:
                  - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
            - listitem [ref=e294]:
              - generic [ref=e300]:
                - generic [ref=e301]:
                  - heading "Remboursement versé" [level=2] [ref=e302]
                  - generic [ref=e303]: Non lue
                - paragraph [ref=e305]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
                - paragraph [ref=e306]:
                  - time [ref=e307]: Il y a 36 min
              - generic [ref=e308]:
                - button "Marquer comme lue" [ref=e309] [cursor=pointer]
                - link "Voir le détail" [ref=e315] [cursor=pointer]:
                  - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
            - listitem [ref=e320]:
              - generic [ref=e325]:
                - generic [ref=e326]:
                  - heading "Achat confirmé" [level=2] [ref=e327]
                  - generic [ref=e328]: Non lue
                - generic [ref=e330]: Billet
                - paragraph [ref=e332]: "1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=e333]:
                  - time [ref=e334]: Il y a 36 min
              - generic [ref=e335]:
                - button "Marquer comme lue" [ref=e336] [cursor=pointer]
                - link "Voir le détail" [ref=e342] [cursor=pointer]:
                  - /url: /tickets/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
            - listitem [ref=e347]:
              - generic [ref=e353]:
                - generic [ref=e354]:
                  - heading "Un billet vous est transféré" [level=2] [ref=e355]
                  - generic [ref=e356]: Non lue
                - generic [ref=e358]: Transfert de billet
                - paragraph [ref=e360]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44.
                - paragraph [ref=e361]:
                  - time [ref=e362]: Il y a 36 min
              - generic [ref=e363]:
                - button "Marquer comme lue" [ref=e364] [cursor=pointer]
                - link "Voir le détail" [ref=e370] [cursor=pointer]:
                  - /url: /tickets?tab=recus#recu-eac2a857-deb9-47c1-95e3-0e0249282fa4
            - listitem [ref=e375]:
              - generic [ref=e382]:
                - generic [ref=e383]:
                  - heading "Invitation de Baobab Scène" [level=2] [ref=e384]
                  - generic [ref=e385]: Non lue
                - generic [ref=e387]: Contrôle d’accès
                - paragraph [ref=e389]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44.
                - paragraph [ref=e390]:
                  - time [ref=e391]: Il y a 36 min
              - generic [ref=e392]:
                - button "Marquer comme lue" [ref=e393] [cursor=pointer]
                - link "Voir le détail" [ref=e399] [cursor=pointer]:
                  - /url: /invitations#invitation-cba1c654-c8e6-45ee-988c-7f0327b9cc43
            - listitem [ref=e404]:
              - generic [ref=e409]:
                - generic [ref=e410]:
                  - heading "Achat confirmé" [level=2] [ref=e411]
                  - generic [ref=e412]: Non lue
                - generic [ref=e414]: Billet
                - paragraph [ref=e416]: "1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=e417]:
                  - time [ref=e418]: Il y a 36 min
              - generic [ref=e419]:
                - button "Marquer comme lue" [ref=e420] [cursor=pointer]
                - link "Voir le détail" [ref=e426] [cursor=pointer]:
                  - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
            - listitem [ref=e431]:
              - generic [ref=e436]:
                - generic [ref=e437]:
                  - heading "Achat confirmé" [level=2] [ref=e438]
                  - generic [ref=e439]: Non lue
                - generic [ref=e441]: Billet
                - paragraph [ref=e443]: "2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=e444]:
                  - time [ref=e445]: Il y a 36 min
              - generic [ref=e446]:
                - button "Marquer comme lue" [ref=e447] [cursor=pointer]
                - link "Voir le détail" [ref=e453] [cursor=pointer]:
                  - /url: /tickets/d5b8c873-b157-4218-9c4d-b94745f8e389
            - listitem [ref=e458]:
              - generic [ref=e463]:
                - heading "Achat confirmé" [level=2] [ref=e465]
                - generic [ref=e466]: Billet
                - paragraph [ref=e468]: "1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=e469]:
                  - time [ref=e470]: Il y a 36 min
              - link "Voir le détail" [ref=e472] [cursor=pointer]:
                - /url: /tickets/a2c9292f-fc2b-4da0-816a-b69899c78f6e
            - listitem [ref=e477]:
              - generic [ref=e482]:
                - heading "Achat confirmé" [level=2] [ref=e484]
                - generic [ref=e485]: Billet
                - paragraph [ref=e487]: "1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=e488]:
                  - time [ref=e489]: Il y a 36 min
              - link "Voir le détail" [ref=e491] [cursor=pointer]:
                - /url: /tickets/d5aed0c4-2a7e-4266-b162-c58c9a563be7
  - contentinfo [ref=e497]:
    - heading "Pied de page" [level=2] [ref=e498]
    - generic [ref=e499]:
      - generic [ref=e500]:
        - paragraph [ref=e501]: Event Village
        - paragraph [ref=e502]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e503]:
        - paragraph [ref=e504]: Sortir
        - list [ref=e505]:
          - listitem [ref=e506]:
            - link "Explorer" [ref=e507] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e508]:
            - link "Ce week-end" [ref=e509] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e510]:
            - link "Gratuits" [ref=e511] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e512]:
        - paragraph [ref=e513]: Réserver
        - list [ref=e514]:
          - listitem [ref=e515]:
            - link "Salles de fête" [ref=e516] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e517]:
            - link "Restaurants et tables" [ref=e518] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e519]:
        - paragraph [ref=e520]: Professionnels
        - list [ref=e521]:
          - listitem [ref=e522]:
            - link "Vendre mes billets" [ref=e523] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e524]:
            - link "Proposer ma salle" [ref=e525] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e526]:
        - paragraph [ref=e527]: Aide
        - list [ref=e528]:
          - listitem [ref=e529]:
            - link "Aide et contact" [ref=e530] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e532]:
            - link "Conditions" [ref=e533] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e534]:
            - link "Confidentialité" [ref=e535] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e536]:
            - link "Mentions légales" [ref=e537] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e538]:
      - generic [ref=e539]: © Event Village 2026
  - alert [ref=e540]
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
      |                                                                   ^ Error: contrôles bloquants de notifications__ordinateur__sombre.png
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