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
+ Received  + 4

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications, 13 non lues" [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e44]:
          - generic [ref=e46]:
            - generic [ref=e47]:
              - heading "Notifications" [level=1] [ref=e48]
              - paragraph [ref=e49]: "Billets, rappels, paiements et changements d’événement : ce qui concerne votre compte, mis à jour en direct."
            - generic [ref=e50]:
              - button "Tout marquer comme lu" [ref=e51] [cursor=pointer]
              - link "Préférences" [ref=e57] [cursor=pointer]:
                - /url: /profile/notifications
          - tablist "Filtrer mes notifications" [ref=e65]:
            - tab "Toutes" [selected] [ref=e66] [cursor=pointer]
            - tab "Non lues , 13" [ref=e68] [cursor=pointer]:
              - generic [ref=e69]: Non lues
              - generic [ref=e70]:
                - generic [ref=e71]: ","
                - text: "13"
            - tab "Événements" [ref=e72] [cursor=pointer]
            - tab "Billets" [ref=e74] [cursor=pointer]
            - tab "Paiements et remboursements" [ref=e76] [cursor=pointer]
            - tab "Réservations et commandes" [ref=e78] [cursor=pointer]
            - tab "Compte" [ref=e80] [cursor=pointer]
            - tab "Alertes" [ref=e82] [cursor=pointer]
            - tab "Informations" [ref=e84] [cursor=pointer]
          - tabpanel "Toutes" [ref=e86]:
            - list [ref=e87]:
              - listitem [ref=e88]:
                - generic [ref=e96]:
                  - generic [ref=e97]:
                    - heading "Demande envoyée" [level=2] [ref=e98]
                    - generic [ref=e99]: Non lue
                  - generic [ref=e101]: Réservation de table
                  - paragraph [ref=e103]: "Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                  - paragraph [ref=e104]:
                    - time [ref=e105]: Il y a 26 min
                - generic [ref=e106]:
                  - button "Marquer comme lue" [ref=e107] [cursor=pointer]
                  - link "Voir le détail" [ref=e113] [cursor=pointer]:
                    - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
              - listitem [ref=e118]:
                - generic [ref=e126]:
                  - generic [ref=e127]:
                    - heading "Demande envoyée" [level=2] [ref=e128]
                    - generic [ref=e129]: Non lue
                  - generic [ref=e131]: Réservation de table
                  - paragraph [ref=e133]: "Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                  - paragraph [ref=e134]:
                    - time [ref=e135]: Il y a 26 min
                - generic [ref=e136]:
                  - button "Marquer comme lue" [ref=e137] [cursor=pointer]
                  - link "Voir le détail" [ref=e143] [cursor=pointer]:
                    - /url: /tables/reservations/991235af-adb6-4b54-be92-b424cc8caf39
              - listitem [ref=e148]:
                - generic [ref=e155]:
                  - generic [ref=e156]:
                    - heading "Réservation demandée" [level=2] [ref=e157]
                    - generic [ref=e158]: Non lue
                  - generic [ref=e160]: Réservation de salle
                  - paragraph [ref=e162]: "Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée."
                  - paragraph [ref=e163]:
                    - time [ref=e164]: Il y a 26 min
                - generic [ref=e165]:
                  - button "Marquer comme lue" [ref=e166] [cursor=pointer]
                  - link "Voir le détail" [ref=e172] [cursor=pointer]:
                    - /url: /halls/reservations/2a3b0a21-6e7d-49af-9939-2c1f0b4729a3
              - listitem [ref=e177]:
                - generic [ref=e185]:
                  - generic [ref=e186]:
                    - heading "Table réservée" [level=2] [ref=e187]
                    - generic [ref=e188]: Non lue
                  - generic [ref=e190]: Réservation de table
                  - paragraph [ref=e192]: Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
                  - paragraph [ref=e193]:
                    - time [ref=e194]: Il y a 26 min
                - generic [ref=e195]:
                  - button "Marquer comme lue" [ref=e196] [cursor=pointer]
                  - link "Voir le détail" [ref=e202] [cursor=pointer]:
                    - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
              - listitem [ref=e207]:
                - generic [ref=e212]:
                  - generic [ref=e213]:
                    - heading "Bienvenue" [level=2] [ref=e214]
                    - generic [ref=e215]: Non lue
                  - generic [ref=e217]: Entrée contrôlée
                  - paragraph [ref=e219]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                  - paragraph [ref=e220]:
                    - time [ref=e221]: Il y a 26 min
                - generic [ref=e222]:
                  - button "Marquer comme lue" [ref=e223] [cursor=pointer]
                  - link "Voir le détail" [ref=e229] [cursor=pointer]:
                    - /url: /events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
              - listitem [ref=e234]:
                - generic [ref=e241]:
                  - generic [ref=e242]:
                    - heading "Événement annulé" [level=2] [ref=e243]
                    - generic [ref=e244]: Non lue
                  - generic [ref=e246]: Statut de l’événement
                  - paragraph [ref=e248]: « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
                  - paragraph [ref=e249]:
                    - time [ref=e250]: Il y a 26 min
                - generic [ref=e251]:
                  - button "Marquer comme lue" [ref=e252] [cursor=pointer]
                  - link "Voir le détail" [ref=e258] [cursor=pointer]:
                    - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
              - listitem [ref=e263]:
                - generic [ref=e268]:
                  - generic [ref=e269]:
                    - heading "Bienvenue" [level=2] [ref=e270]
                    - generic [ref=e271]: Non lue
                  - generic [ref=e273]: Entrée contrôlée
                  - paragraph [ref=e275]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                  - paragraph [ref=e276]:
                    - time [ref=e277]: Il y a 26 min
                - generic [ref=e278]:
                  - button "Marquer comme lue" [ref=e279] [cursor=pointer]
                  - link "Voir le détail" [ref=e285] [cursor=pointer]:
                    - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
              - listitem [ref=e290]:
                - generic [ref=e296]:
                  - generic [ref=e297]:
                    - heading "Remboursement versé" [level=2] [ref=e298]
                    - generic [ref=e299]: Non lue
                  - paragraph [ref=e301]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
                  - paragraph [ref=e302]:
                    - time [ref=e303]: Il y a 26 min
                - generic [ref=e304]:
                  - button "Marquer comme lue" [ref=e305] [cursor=pointer]
                  - link "Voir le détail" [ref=e311] [cursor=pointer]:
                    - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
              - listitem [ref=e316]:
                - generic [ref=e321]:
                  - generic [ref=e322]:
                    - heading "Achat confirmé" [level=2] [ref=e323]
                    - generic [ref=e324]: Non lue
                  - generic [ref=e326]: Billet
                  - paragraph [ref=e328]: "1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e329]:
                    - time [ref=e330]: Il y a 26 min
                - generic [ref=e331]:
                  - button "Marquer comme lue" [ref=e332] [cursor=pointer]
                  - link "Voir le détail" [ref=e338] [cursor=pointer]:
                    - /url: /tickets/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
              - listitem [ref=e343]:
                - generic [ref=e349]:
                  - generic [ref=e350]:
                    - heading "Un billet vous est transféré" [level=2] [ref=e351]
                    - generic [ref=e352]: Non lue
                  - generic [ref=e354]: Transfert de billet
                  - paragraph [ref=e356]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44.
                  - paragraph [ref=e357]:
                    - time [ref=e358]: Il y a 26 min
                - generic [ref=e359]:
                  - button "Marquer comme lue" [ref=e360] [cursor=pointer]
                  - link "Voir le détail" [ref=e366] [cursor=pointer]:
                    - /url: /tickets?tab=recus#recu-eac2a857-deb9-47c1-95e3-0e0249282fa4
              - listitem [ref=e371]:
                - generic [ref=e378]:
                  - generic [ref=e379]:
                    - heading "Invitation de Baobab Scène" [level=2] [ref=e380]
                    - generic [ref=e381]: Non lue
                  - generic [ref=e383]: Contrôle d’accès
                  - paragraph [ref=e385]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44.
                  - paragraph [ref=e386]:
                    - time [ref=e387]: Il y a 26 min
                - generic [ref=e388]:
                  - button "Marquer comme lue" [ref=e389] [cursor=pointer]
                  - link "Voir le détail" [ref=e395] [cursor=pointer]:
                    - /url: /invitations#invitation-cba1c654-c8e6-45ee-988c-7f0327b9cc43
              - listitem [ref=e400]:
                - generic [ref=e405]:
                  - generic [ref=e406]:
                    - heading "Achat confirmé" [level=2] [ref=e407]
                    - generic [ref=e408]: Non lue
                  - generic [ref=e410]: Billet
                  - paragraph [ref=e412]: "1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e413]:
                    - time [ref=e414]: Il y a 26 min
                - generic [ref=e415]:
                  - button "Marquer comme lue" [ref=e416] [cursor=pointer]
                  - link "Voir le détail" [ref=e422] [cursor=pointer]:
                    - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
              - listitem [ref=e427]:
                - generic [ref=e432]:
                  - generic [ref=e433]:
                    - heading "Achat confirmé" [level=2] [ref=e434]
                    - generic [ref=e435]: Non lue
                  - generic [ref=e437]: Billet
                  - paragraph [ref=e439]: "2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e440]:
                    - time [ref=e441]: Il y a 26 min
                - generic [ref=e442]:
                  - button "Marquer comme lue" [ref=e443] [cursor=pointer]
                  - link "Voir le détail" [ref=e449] [cursor=pointer]:
                    - /url: /tickets/d5b8c873-b157-4218-9c4d-b94745f8e389
              - listitem [ref=e454]:
                - generic [ref=e459]:
                  - heading "Achat confirmé" [level=2] [ref=e461]
                  - generic [ref=e462]: Billet
                  - paragraph [ref=e464]: "1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e465]:
                    - time [ref=e466]: Il y a 26 min
                - link "Voir le détail" [ref=e468] [cursor=pointer]:
                  - /url: /tickets/a2c9292f-fc2b-4da0-816a-b69899c78f6e
              - listitem [ref=e473]:
                - generic [ref=e478]:
                  - heading "Achat confirmé" [level=2] [ref=e480]
                  - generic [ref=e481]: Billet
                  - paragraph [ref=e483]: "1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
                  - paragraph [ref=e484]:
                    - time [ref=e485]: Il y a 26 min
                - link "Voir le détail" [ref=e487] [cursor=pointer]:
                  - /url: /tickets/d5aed0c4-2a7e-4266-b162-c58c9a563be7
    - navigation "Navigation rapide":
      - generic [ref=e492]:
        - link "Accueil" [ref=e493] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e498] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e503] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e507] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e511] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e517]:
    - heading "Pied de page" [level=2] [ref=e518]
    - navigation "Aide" [ref=e520]:
      - list [ref=e521]:
        - listitem [ref=e522]:
          - link "Aide" [ref=e523] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e525]:
          - link "Conditions" [ref=e526] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e527]:
          - link "Confidentialité" [ref=e528] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e529]:
          - link "Mentions légales" [ref=e530] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e531]:
      - generic [ref=e532]: © Event Village 2026
  - alert [ref=e533]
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