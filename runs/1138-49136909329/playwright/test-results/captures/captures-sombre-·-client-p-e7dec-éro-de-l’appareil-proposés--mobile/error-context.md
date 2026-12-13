# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-rapide — Paiement — achat rapide (dernier opérateur et numéro de l’appareil proposés)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-rapide__mobile__sombre.png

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
          - region [ref=e35]:
            - generic [ref=e37]:
              - link "Retour aux événements" [ref=e38] [cursor=pointer]:
                - /url: /explore
                - generic [aria-hidden] [ref=e41]: Retour
              - generic [ref=e42]:
                - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e43] [cursor=pointer]'
                - button "Partager l’événement" [ref=e46] [cursor=pointer]
            - generic [ref=e53]:
              - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e55]
              - generic [ref=e56]:
                - generic [ref=e57]: Concerts & Musique
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e60]
                - paragraph [ref=e61]: Organisé par Baobab Scène
                - list "Date et lieu" [ref=e62]:
                  - listitem [ref=e63]:
                    - generic [ref=e66]:
                      - generic [ref=e67]: Dimanche 13 décembre 2026 à 17:45
                      - generic [ref=e68]: Jusqu’à 22:45
                  - listitem [ref=e69]:
                    - generic [ref=e73]:
                      - generic [ref=e74]: Esplanade de la Corniche Ouest
                      - generic [ref=e75]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - paragraph [ref=e77]:
                  - generic [aria-hidden] [ref=e81]: Commence dans 39 min 03 s
                  - generic [ref=e82]: Commence dans 40 minutes
          - generic [ref=e84]:
            - article [ref=e85]:
              - list "Infos de l’événement" [ref=e86]:
                - listitem [ref=e87]:
                  - generic [ref=e91]:
                    - paragraph [ref=e92]: Billet dans l’application
                    - paragraph [ref=e93]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e94]:
                - heading "À propos" [level=2] [ref=e95]
                - paragraph [ref=e96]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
              - region [ref=e97]:
                - heading "Programme" [level=2] [ref=e98]
                - list [ref=e99]:
                  - listitem [ref=e100]:
                    - generic [ref=e102]:
                      - paragraph [ref=e103]: 19:30
                      - generic [ref=e104]: Activité
                    - paragraph [ref=e106]: Ouverture des portes
                  - listitem [ref=e107]:
                    - generic [ref=e109]:
                      - paragraph [ref=e110]: 20:30
                      - generic [ref=e111]: Artiste
                    - paragraph [ref=e113]: Première partie
                    - paragraph [ref=e114]: Troupe Kër Gëstu
                  - listitem [ref=e115]:
                    - generic [ref=e117]:
                      - paragraph [ref=e118]: 22:00
                      - generic [ref=e119]: Artiste
                    - paragraph [ref=e121]: Grand cercle de sabar
                    - paragraph [ref=e122]: Ensemble Ndawrabine des Parcelles
                  - listitem [ref=e123]:
                    - generic [ref=e125]:
                      - paragraph [ref=e126]: 23:30
                      - generic [ref=e127]: Activité
                    - paragraph [ref=e129]: Bœuf final avec le public
              - region [ref=e130]:
                - heading "Lieu et accès" [level=2] [ref=e131]
                - generic [ref=e132]:
                  - paragraph [ref=e133]: Esplanade de la Corniche Ouest
                  - paragraph [ref=e134]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - generic [ref=e135]:
                  - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e142]:
                    - generic [ref=e143]: Nuit du Sabar — édition d’a…
                  - button "Afficher la carte" [ref=e147] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e152] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
                - generic [ref=e162]:
                  - generic [ref=e169]:
                    - paragraph [ref=e170]: Stationnement
                    - generic [ref=e171]: Stationnement surveillé à proximité.
                  - generic [ref=e177]:
                    - paragraph [ref=e178]: Paiement
                    - generic [ref=e179]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                  - generic [ref=e185]:
                    - paragraph [ref=e186]: Règlement et consignes
                    - generic [ref=e187]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e188]:
                - generic [ref=e190]:
                  - paragraph [ref=e191]: Organisateur
                  - paragraph [ref=e192]: Baobab Scène
                - 'link "Voir sa page : Baobab Scène" [ref=e193] [cursor=pointer]':
                  - /url: /p/baobab-scene
                  - text: Voir sa page
                  - generic [ref=e196]: ": Baobab Scène"
              - paragraph [ref=e197]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e198] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=3c15081d-7b39-4251-9855-06c007d25647
            - complementary [ref=e199]:
              - generic [ref=e200]:
                - generic [ref=e201]:
                  - generic [ref=e202]:
                    - heading "Billetterie" [level=2] [ref=e203]
                    - paragraph [ref=e204]: "Choisissez vos billets : places mises à jour en direct."
                  - status [ref=e205]: En direct
                - list "Catégories de billets" [ref=e207]:
                  - listitem [ref=e208]:
                    - generic [ref=e210]:
                      - generic [ref=e211]:
                        - heading "VIP" [level=3] [ref=e212]
                        - paragraph [ref=e213]: 15 000 F CFA
                        - paragraph [ref=e214]: Disponible
                        - paragraph [ref=e215]: Carré assis, entrée dédiée, une boisson offerte.
                      - group "Quantité VIP" [ref=e216]:
                        - button "Retirer un billet VIP" [disabled] [ref=e217]
                        - status [ref=e220]: "0"
                        - button "Ajouter un billet VIP" [ref=e221] [cursor=pointer]
                  - listitem [ref=e224]:
                    - generic [ref=e226]:
                      - generic [ref=e227]:
                        - heading "Standard" [level=3] [ref=e228]
                        - paragraph [ref=e229]: 5 000 F CFA
                        - paragraph [ref=e230]: Disponible
                        - paragraph [ref=e231]: Accès à l’esplanade.
                      - group "Quantité Standard" [ref=e232]:
                        - button "Retirer un billet Standard" [ref=e233] [cursor=pointer]
                        - status [ref=e236]: "1"
                        - button "Ajouter un billet Standard" [ref=e237] [cursor=pointer]
                    - paragraph [ref=e240]: "1 × 5 000 F CFA : 5 000 F CFA"
                - generic [ref=e241]:
                  - generic [ref=e242]:
                    - generic [ref=e243]:
                      - term [ref=e244]: Billets
                      - definition [ref=e245]: 5 000 F CFA
                    - generic [ref=e246]:
                      - term [ref=e247]: Frais de service
                      - definition [ref=e248]: 250 F CFA
                  - generic [ref=e249]:
                    - generic [ref=e250]: Total (1 billet)
                    - generic [ref=e251]: 5 250 F CFA
                  - button "Acheter 1 billet (5 250 F CFA)" [ref=e252] [cursor=pointer]
                  - paragraph [ref=e257]: Frais de service inclus dans le total, affiché avant le paiement.
                - generic [ref=e258]:
                  - paragraph [ref=e259]:
                    - generic [ref=e260]: Payer avec
                    - generic [ref=e261]: Wave
                    - generic [ref=e263]: ou
                    - generic [ref=e264]: Orange Money
                  - paragraph [ref=e266]: Billet avec QR code dans Mes billets, dès le paiement
              - region "Achat des billets" [ref=e271]:
                - generic [ref=e272]:
                  - generic [ref=e273]:
                    - paragraph [ref=e274]: 1 × Standard
                    - paragraph [ref=e275]: 5 250 F CFA
                  - button "Acheter (1)" [ref=e276] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e278]:
        - link "Accueil" [ref=e280] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e286] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e292] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e297] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e302]: "13"
          - generic [ref=e303]:
            - text: Notifications
            - generic [ref=e304]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e305] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e312]:
    - heading "Pied de page" [level=2] [ref=e313]
    - generic [ref=e314]:
      - generic [ref=e315]:
        - paragraph [ref=e316]: Event Village
        - paragraph [ref=e317]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e318]:
        - paragraph [ref=e319]: Sortir
        - list [ref=e320]:
          - listitem [ref=e321]:
            - link "Explorer les événements" [ref=e322] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e323]:
            - link "Aujourd’hui" [ref=e324] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e325]:
            - link "Ce week-end" [ref=e326] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e327]:
            - link "Événements gratuits" [ref=e328] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e329]:
        - paragraph [ref=e330]: Services
        - list [ref=e331]:
          - listitem [ref=e332]:
            - link "Billetterie" [ref=e333] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e334]:
            - link "Salles de fête" [ref=e335] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e336]:
            - link "Restaurants et tables" [ref=e337] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e338]:
        - paragraph [ref=e339]: Mon compte
        - list [ref=e340]:
          - listitem [ref=e341]:
            - link "Mes billets" [ref=e342] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e343]:
            - link "Mes commandes" [ref=e344] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e345]:
            - link "Notifications" [ref=e346] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e347]:
            - link "Mon profil" [ref=e348] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e349]:
        - paragraph [ref=e350]: Professionnels
        - list [ref=e351]:
          - listitem [ref=e352]:
            - link "Vendre mes billets" [ref=e353] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e354]:
            - link "Proposer ma salle ou mon restaurant" [ref=e355] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e356]:
        - paragraph [ref=e357]: Event Village
        - list [ref=e358]:
          - listitem [ref=e359]:
            - link "Aide et contact" [ref=e360] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e361]:
            - link "Conditions générales" [ref=e362] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e363]:
            - link "Confidentialité" [ref=e364] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e365]:
            - link "Mentions légales" [ref=e366] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e367]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e368]
  - dialog [ref=e371]:
    - generic [ref=e372]:
      - generic [ref=e378]:
        - heading "Paiement sécurisé" [level=2] [ref=e379]
        - paragraph [ref=e380]: Mobile Money, par SamirPay
      - button "Fermer" [ref=e381] [cursor=pointer]
    - generic [ref=e387]:
      - group "Payer avec" [ref=e388]:
        - generic [ref=e389]: Payer avec *
        - generic [ref=e390]:
          - generic [ref=e391] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=e392]
            - generic [ref=e395]:
              - generic [ref=e396]: Wave
              - generic [ref=e397]: Mobile Money
          - generic [ref=e398] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [checked] [ref=e399]
            - generic [ref=e402]:
              - generic [ref=e403]: Orange Money
              - generic [ref=e404]: Mobile Money
      - generic [ref=e408]:
        - generic [ref=e409]: Numéro Orange Money du payeur *
        - generic [ref=e410]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Orange Money du payeur" [ref=e411]:
            - /placeholder: 77 123 45 67
            - text: 78 123 45 67
        - paragraph [ref=e415]: Numéro de votre dernier paiement sur ce téléphone. Modifiez-le si un autre compte Orange Money paie.
        - status [ref=e416]:
          - text: Le paiement sera demandé au
          - generic [ref=e417]: +221 78 123 45 67
          - text: .
      - generic [ref=e418]:
        - generic [ref=e419]:
          - paragraph [ref=e420]: Récapitulatif
          - paragraph [ref=e421]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=e422]:
          - generic [ref=e423]:
            - term [ref=e424]: Prix des billets
            - definition [ref=e425]: 5 000 F CFA
          - generic [ref=e426]:
            - term [ref=e427]: Frais de service (5 %)
            - definition [ref=e428]: 250 F CFA
          - generic [ref=e429]:
            - term [ref=e430]: Total à payer
            - definition [ref=e431]: 5 250 F CFA
      - list [ref=e432]:
        - listitem [ref=e433]:
          - generic [ref=e436]:
            - text: Vous validerez ensuite le paiement dans Orange Money, depuis le
            - generic [ref=e437]: +221 78 123 45 67
            - text: .
        - listitem [ref=e438]:
          - generic [ref=e442]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=e443]:
          - generic [ref=e446]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=e447]:
        - generic [ref=e451]:
          - paragraph [ref=e452]: Pas de rétractation
          - paragraph [ref=e453]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=e454]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=e455]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=e456] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=e457] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0)." [ref=e458]
          - generic [ref=e459]:
            - text: J’accepte les
            - link "conditions générales" [ref=e460]:
              - /url: /conditions
            - text: (version 1.0).
        - generic [ref=e461] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=e462]
          - generic [ref=e463]: Je comprends qu’il n’y a pas de droit de rétractation.
      - paragraph [ref=e464]:
        - generic [ref=e468]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
      - generic [ref=e469]:
        - generic [ref=e470]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs avec Orange Money" [disabled] [ref=e471]
        - generic [ref=e474]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, ou appuyez sur Entrée.
        - paragraph [ref=e475]:
          - generic [ref=e478]: Cochez les conditions ci-dessus pour payer.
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
      |                                                                   ^ Error: contrôles bloquants de paiement-rapide__mobile__sombre.png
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