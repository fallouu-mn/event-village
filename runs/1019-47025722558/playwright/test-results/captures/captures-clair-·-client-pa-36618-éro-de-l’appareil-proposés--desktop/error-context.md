# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> paiement-rapide — Paiement — achat rapide (dernier opérateur et numéro de l’appareil proposés)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-rapide__ordinateur__clair.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core color-contrast (serious, 1 nœud(s)) : Elements must meet minimum color contrast ratio thresholds",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - navigation "Rubriques" [ref=e13]:
          - link "Accueil" [ref=e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=e24]:
        - button "Notifications, 13 non lues" [ref=e26] [cursor=pointer]:
          - generic [ref=e30]: "13"
        - button "Fatou Mbaye" [ref=e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=e33]: FM
    - main [ref=e37]:
      - generic [ref=e39]:
        - region [ref=e40]:
          - generic [ref=e42]:
            - link "Retour aux événements" [ref=e43] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e46]: Retour aux événements
            - generic [ref=e47]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e48] [cursor=pointer]'
              - button "Partager l’événement" [ref=e51] [cursor=pointer]:
                - generic [aria-hidden] [ref=e58]: Partager
          - generic [ref=e59]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e61]
            - generic [ref=e62]:
              - generic [ref=e63]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e66]
              - paragraph [ref=e67]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=e68]:
                - listitem [ref=e69]:
                  - generic [ref=e72]:
                    - generic [ref=e73]: Jeudi 3 décembre 2026 à 04:00
                    - generic [ref=e74]: Jusqu’à 09:00
                - listitem [ref=e75]:
                  - generic [ref=e79]:
                    - generic [ref=e80]: Esplanade de la Corniche Ouest
                    - generic [ref=e81]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=e83]:
                - generic [aria-hidden] [ref=e87]: Commence dans 30 min 12 s
                - generic [ref=e88]: Commence dans 31 minutes
        - generic [ref=e90]:
          - article [ref=e91]:
            - list "Infos de l’événement" [ref=e92]:
              - listitem [ref=e93]:
                - generic [ref=e97]:
                  - paragraph [ref=e98]: Billet dans l’application
                  - paragraph [ref=e99]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=e100]:
              - heading "À propos" [level=2] [ref=e101]
              - paragraph [ref=e102]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=e103]:
              - heading "Programme" [level=2] [ref=e104]
              - list [ref=e105]:
                - listitem [ref=e106]:
                  - generic [ref=e108]:
                    - paragraph [ref=e109]: 19:30
                    - generic [ref=e110]: Activité
                  - paragraph [ref=e112]: Ouverture des portes
                - listitem [ref=e113]:
                  - generic [ref=e115]:
                    - paragraph [ref=e116]: 20:30
                    - generic [ref=e117]: Artiste
                  - paragraph [ref=e119]: Première partie
                  - paragraph [ref=e120]: Troupe Kër Gëstu
                - listitem [ref=e121]:
                  - generic [ref=e123]:
                    - paragraph [ref=e124]: 22:00
                    - generic [ref=e125]: Artiste
                  - paragraph [ref=e127]: Grand cercle de sabar
                  - paragraph [ref=e128]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=e129]:
                  - generic [ref=e131]:
                    - paragraph [ref=e132]: 23:30
                    - generic [ref=e133]: Activité
                  - paragraph [ref=e135]: Bœuf final avec le public
            - region [ref=e136]:
              - heading "Lieu et accès" [level=2] [ref=e137]
              - generic [ref=e138]:
                - paragraph [ref=e139]: Esplanade de la Corniche Ouest
                - paragraph [ref=e140]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=e141]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e148]:
                  - generic [ref=e149]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=e153] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e158] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=e168]:
                - generic [ref=e175]:
                  - paragraph [ref=e176]: Stationnement
                  - generic [ref=e177]: Stationnement surveillé à proximité.
                - generic [ref=e183]:
                  - paragraph [ref=e184]: Paiement
                  - generic [ref=e185]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                - generic [ref=e191]:
                  - paragraph [ref=e192]: Règlement et consignes
                  - generic [ref=e193]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=e194]:
              - generic [ref=e196]:
                - paragraph [ref=e197]: Organisateur
                - paragraph [ref=e198]: Baobab Scène
            - paragraph [ref=e199]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e200] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=324224bf-9914-413e-8b10-33fa09db215e
          - complementary [ref=e201]:
            - generic [ref=e202]:
              - generic [ref=e203]:
                - generic [ref=e204]:
                  - heading "Billetterie" [level=2] [ref=e205]
                  - paragraph [ref=e206]: "Choisissez vos billets : places mises à jour en direct."
                - status [ref=e207]: En direct
              - list "Catégories de billets" [ref=e209]:
                - listitem [ref=e210]:
                  - generic [ref=e212]:
                    - generic [ref=e213]:
                      - heading "VIP" [level=3] [ref=e214]
                      - paragraph [ref=e215]: 15 000 F CFA
                      - paragraph [ref=e216]: Disponible
                      - paragraph [ref=e217]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=e218]:
                      - button "Retirer un billet VIP" [disabled] [ref=e219]
                      - status [ref=e222]: "0"
                      - button "Ajouter un billet VIP" [ref=e223] [cursor=pointer]
                - listitem [ref=e226]:
                  - generic [ref=e228]:
                    - generic [ref=e229]:
                      - heading "Standard" [level=3] [ref=e230]
                      - paragraph [ref=e231]: 5 000 F CFA
                      - paragraph [ref=e232]: Disponible
                      - paragraph [ref=e233]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=e234]:
                      - button "Retirer un billet Standard" [ref=e235] [cursor=pointer]
                      - status [ref=e238]: "1"
                      - button "Ajouter un billet Standard" [ref=e239] [cursor=pointer]
                  - paragraph [ref=e242]: "1 × 5 000 F CFA : 5 000 F CFA"
              - generic [ref=e243]:
                - generic [ref=e244]:
                  - generic [ref=e245]:
                    - term [ref=e246]: Billets
                    - definition [ref=e247]: 5 000 F CFA
                  - generic [ref=e248]:
                    - term [ref=e249]: Frais de service
                    - definition [ref=e250]: 250 F CFA
                - generic [ref=e251]:
                  - generic [ref=e252]: Total (1 billet)
                  - generic [ref=e253]: 5 250 F CFA
                - button "Acheter 1 billet (5 250 F CFA)" [ref=e254] [cursor=pointer]
                - paragraph [ref=e259]: Frais de service inclus dans le total, affiché avant le paiement.
              - generic [ref=e260]:
                - paragraph [ref=e261]:
                  - generic [ref=e262]: Payer avec
                  - generic [ref=e263]: Wave
                  - generic [ref=e265]: ou
                  - generic [ref=e266]: Orange Money
                - paragraph [ref=e268]: Billet avec QR code dans Mes billets, dès le paiement
  - contentinfo [ref=e273]:
    - heading "Pied de page" [level=2] [ref=e274]
    - generic [ref=e275]:
      - generic [ref=e276]:
        - paragraph [ref=e277]: Event Village
        - paragraph [ref=e278]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e279]:
        - paragraph [ref=e280]: Sortir
        - list [ref=e281]:
          - listitem [ref=e282]:
            - link "Explorer les événements" [ref=e283] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e284]:
            - link "Aujourd’hui" [ref=e285] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e286]:
            - link "Ce week-end" [ref=e287] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e288]:
            - link "Événements gratuits" [ref=e289] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e290]:
        - paragraph [ref=e291]: Services
        - list [ref=e292]:
          - listitem [ref=e293]:
            - link "Billetterie" [ref=e294] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e295]:
            - link "Salles de fête" [ref=e296] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e297]:
            - link "Restaurants et tables" [ref=e298] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e299]:
        - paragraph [ref=e300]: Mon compte
        - list [ref=e301]:
          - listitem [ref=e302]:
            - link "Mes billets" [ref=e303] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e304]:
            - link "Mes commandes" [ref=e305] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e306]:
            - link "Notifications" [ref=e307] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e308]:
            - link "Mon profil" [ref=e309] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e310]:
        - paragraph [ref=e311]: Professionnels
        - list [ref=e312]:
          - listitem [ref=e313]:
            - link "Vendre mes billets" [ref=e314] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e315]:
            - link "Proposer ma salle ou mon restaurant" [ref=e316] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e317]:
        - paragraph [ref=e318]: Event Village
        - list [ref=e319]:
          - listitem [ref=e320]:
            - link "Aide et contact" [ref=e321] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e322]:
            - link "Conditions générales" [ref=e323] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e324]:
            - link "Confidentialité" [ref=e325] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e326]:
            - link "Mentions légales" [ref=e327] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e328]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e329]
  - dialog [ref=e332]:
    - generic [ref=e333]:
      - generic [ref=e339]:
        - heading "Paiement sécurisé" [level=2] [ref=e340]
        - paragraph [ref=e341]: Mobile Money, par SamirPay
      - button "Fermer" [ref=e342] [cursor=pointer]
    - generic [ref=e348]:
      - group "Payer avec" [ref=e349]:
        - generic [ref=e350]: Payer avec *
        - generic [ref=e351]:
          - generic [ref=e352] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=e353]
            - generic [ref=e356]:
              - generic [ref=e357]: Wave
              - generic [ref=e358]: Mobile Money
          - generic [ref=e359] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [checked] [ref=e360]
            - generic [ref=e363]:
              - generic [ref=e364]: Orange Money
              - generic [ref=e365]: Mobile Money
      - generic [ref=e369]:
        - generic [ref=e370]: Numéro Orange Money du payeur *
        - generic [ref=e371]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Orange Money du payeur" [ref=e372]:
            - /placeholder: 77 123 45 67
            - text: 78 123 45 67
        - paragraph [ref=e376]: Numéro de votre dernier paiement sur ce téléphone. Modifiez-le si un autre compte Orange Money paie.
        - status [ref=e377]:
          - text: Le paiement sera demandé au
          - generic [ref=e378]: +221 78 123 45 67
          - text: .
      - generic [ref=e379]:
        - generic [ref=e380]:
          - paragraph [ref=e381]: Récapitulatif
          - paragraph [ref=e382]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=e383]:
          - generic [ref=e384]:
            - term [ref=e385]: Prix des billets
            - definition [ref=e386]: 5 000 F CFA
          - generic [ref=e387]:
            - term [ref=e388]: Frais de service (5 %)
            - definition [ref=e389]: 250 F CFA
          - generic [ref=e390]:
            - term [ref=e391]: Total à payer
            - definition [ref=e392]: 5 250 F CFA
      - list [ref=e393]:
        - listitem [ref=e394]:
          - generic [ref=e397]:
            - text: Vous validerez ensuite le paiement dans Orange Money, depuis le
            - generic [ref=e398]: +221 78 123 45 67
            - text: .
        - listitem [ref=e399]:
          - generic [ref=e403]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=e404]:
          - generic [ref=e407]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=e408]:
        - generic [ref=e412]:
          - paragraph [ref=e413]: Pas de rétractation
          - paragraph [ref=e414]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=e415]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=e416]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=e417] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=e418] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0)." [ref=e419]
          - generic [ref=e420]:
            - text: J’accepte les
            - link "conditions générales" [ref=e421]:
              - /url: /conditions
            - text: (version 1.0).
        - generic [ref=e422] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=e423]
          - generic [ref=e424]: Je comprends qu’il n’y a pas de droit de rétractation.
      - paragraph [ref=e425]:
        - generic [ref=e429]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
      - generic [ref=e430]:
        - generic [ref=e431]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs avec Orange Money" [disabled] [ref=e432]
        - generic [ref=e435]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, ou appuyez sur Entrée.
        - paragraph [ref=e436]:
          - generic [ref=e439]: Cochez les conditions ci-dessus pour payer.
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
      |                                                                   ^ Error: contrôles bloquants de paiement-rapide__ordinateur__clair.png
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