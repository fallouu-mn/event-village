# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> paiement-rapide — Paiement — achat rapide (dernier opérateur et numéro de l’appareil proposés)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-rapide__mobile__clair.png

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
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: FM
      - main [ref=e28]:
        - generic [ref=e30]:
          - region [ref=e31]:
            - generic [ref=e33]:
              - link "Retour aux événements" [ref=e34] [cursor=pointer]:
                - /url: /explore
                - generic [aria-hidden] [ref=e37]: Retour
              - generic [ref=e38]:
                - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e39] [cursor=pointer]'
                - button "Partager l’événement" [ref=e42] [cursor=pointer]
            - generic [ref=e49]:
              - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e51]
              - generic [ref=e52]:
                - generic [ref=e53]: Concerts & Musique
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e56]
                - paragraph [ref=e57]: Organisé par Baobab Scène
                - list "Date et lieu" [ref=e58]:
                  - listitem [ref=e59]:
                    - generic [ref=e62]:
                      - generic [ref=e63]: Jeudi 3 décembre 2026 à 04:00
                      - generic [ref=e64]: Jusqu’à 09:00
                  - listitem [ref=e65]:
                    - generic [ref=e69]:
                      - generic [ref=e70]: Esplanade de la Corniche Ouest
                      - generic [ref=e71]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - paragraph [ref=e73]:
                  - generic [aria-hidden] [ref=e77]: Commence dans 42 min 13 s
                  - generic [ref=e78]: Commence dans 43 minutes
          - generic [ref=e80]:
            - article [ref=e81]:
              - list "Infos de l’événement" [ref=e82]:
                - listitem [ref=e83]:
                  - generic [ref=e87]:
                    - paragraph [ref=e88]: Billet dans l’application
                    - paragraph [ref=e89]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e90]:
                - heading "À propos" [level=2] [ref=e91]
                - paragraph [ref=e92]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
              - region [ref=e93]:
                - heading "Programme" [level=2] [ref=e94]
                - list [ref=e95]:
                  - listitem [ref=e96]:
                    - generic [ref=e98]:
                      - paragraph [ref=e99]: 19:30
                      - generic [ref=e100]: Activité
                    - paragraph [ref=e102]: Ouverture des portes
                  - listitem [ref=e103]:
                    - generic [ref=e105]:
                      - paragraph [ref=e106]: 20:30
                      - generic [ref=e107]: Artiste
                    - paragraph [ref=e109]: Première partie
                    - paragraph [ref=e110]: Troupe Kër Gëstu
                  - listitem [ref=e111]:
                    - generic [ref=e113]:
                      - paragraph [ref=e114]: 22:00
                      - generic [ref=e115]: Artiste
                    - paragraph [ref=e117]: Grand cercle de sabar
                    - paragraph [ref=e118]: Ensemble Ndawrabine des Parcelles
                  - listitem [ref=e119]:
                    - generic [ref=e121]:
                      - paragraph [ref=e122]: 23:30
                      - generic [ref=e123]: Activité
                    - paragraph [ref=e125]: Bœuf final avec le public
              - region [ref=e126]:
                - heading "Lieu et accès" [level=2] [ref=e127]
                - generic [ref=e128]:
                  - paragraph [ref=e129]: Esplanade de la Corniche Ouest
                  - paragraph [ref=e130]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - generic [ref=e131]:
                  - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e138]:
                    - generic [ref=e139]: Nuit du Sabar — édition d’a…
                  - button "Afficher la carte" [ref=e143] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e148] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
                - generic [ref=e158]:
                  - generic [ref=e165]:
                    - paragraph [ref=e166]: Stationnement
                    - generic [ref=e167]: Stationnement surveillé à proximité.
                  - generic [ref=e173]:
                    - paragraph [ref=e174]: Paiement
                    - generic [ref=e175]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                  - generic [ref=e181]:
                    - paragraph [ref=e182]: Règlement et consignes
                    - generic [ref=e183]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e184]:
                - generic [ref=e186]:
                  - paragraph [ref=e187]: Organisateur
                  - paragraph [ref=e188]: Baobab Scène
              - paragraph [ref=e189]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e190] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=324224bf-9914-413e-8b10-33fa09db215e
            - complementary [ref=e191]:
              - generic [ref=e192]:
                - generic [ref=e193]:
                  - generic [ref=e194]:
                    - heading "Billetterie" [level=2] [ref=e195]
                    - paragraph [ref=e196]: "Choisissez vos billets : places mises à jour en direct."
                  - status [ref=e197]: En direct
                - list "Catégories de billets" [ref=e199]:
                  - listitem [ref=e200]:
                    - generic [ref=e202]:
                      - generic [ref=e203]:
                        - heading "VIP" [level=3] [ref=e204]
                        - paragraph [ref=e205]: 15 000 F CFA
                        - paragraph [ref=e206]: Disponible
                        - paragraph [ref=e207]: Carré assis, entrée dédiée, une boisson offerte.
                      - group "Quantité VIP" [ref=e208]:
                        - button "Retirer un billet VIP" [disabled] [ref=e209]
                        - status [ref=e212]: "0"
                        - button "Ajouter un billet VIP" [ref=e213] [cursor=pointer]
                  - listitem [ref=e216]:
                    - generic [ref=e218]:
                      - generic [ref=e219]:
                        - heading "Standard" [level=3] [ref=e220]
                        - paragraph [ref=e221]: 5 000 F CFA
                        - paragraph [ref=e222]: Disponible
                        - paragraph [ref=e223]: Accès à l’esplanade.
                      - group "Quantité Standard" [ref=e224]:
                        - button "Retirer un billet Standard" [ref=e225] [cursor=pointer]
                        - status [ref=e228]: "1"
                        - button "Ajouter un billet Standard" [ref=e229] [cursor=pointer]
                    - paragraph [ref=e232]: "1 × 5 000 F CFA : 5 000 F CFA"
                - generic [ref=e233]:
                  - generic [ref=e234]:
                    - generic [ref=e235]:
                      - term [ref=e236]: Billets
                      - definition [ref=e237]: 5 000 F CFA
                    - generic [ref=e238]:
                      - term [ref=e239]: Frais de service
                      - definition [ref=e240]: 250 F CFA
                  - generic [ref=e241]:
                    - generic [ref=e242]: Total (1 billet)
                    - generic [ref=e243]: 5 250 F CFA
                  - button "Acheter 1 billet (5 250 F CFA)" [ref=e244] [cursor=pointer]
                  - paragraph [ref=e249]: Frais de service inclus dans le total, affiché avant le paiement.
                - generic [ref=e250]:
                  - paragraph [ref=e251]:
                    - generic [ref=e252]: Payer avec
                    - generic [ref=e253]: Wave
                    - generic [ref=e255]: ou
                    - generic [ref=e256]: Orange Money
                  - paragraph [ref=e258]: Billet avec QR code dans Mes billets, dès le paiement
              - region "Achat des billets" [ref=e263]:
                - generic [ref=e264]:
                  - generic [ref=e265]:
                    - paragraph [ref=e266]: 1 × Standard
                    - paragraph [ref=e267]: 5 250 F CFA
                  - button "Acheter (1)" [ref=e268] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e270]:
        - link "Accueil" [ref=e272] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e278] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e284] [cursor=pointer]:
          - /url: /tickets
        - link "Alertes (nouvelles notifications)" [ref=e289] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e295]:
            - text: Alertes
            - generic [ref=e296]: (nouvelles notifications)
        - link "Gains" [ref=e297] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e304]:
    - heading "Pied de page" [level=2] [ref=e305]
    - generic [ref=e306]:
      - generic [ref=e307]:
        - paragraph [ref=e308]: Event Village
        - paragraph [ref=e309]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e310]:
        - paragraph [ref=e311]: Sortir
        - list [ref=e312]:
          - listitem [ref=e313]:
            - link "Explorer les événements" [ref=e314] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e315]:
            - link "Aujourd’hui" [ref=e316] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e317]:
            - link "Ce week-end" [ref=e318] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e319]:
            - link "Événements gratuits" [ref=e320] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e321]:
        - paragraph [ref=e322]: Services
        - list [ref=e323]:
          - listitem [ref=e324]:
            - link "Billetterie" [ref=e325] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e326]:
            - link "Salles de fête" [ref=e327] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e328]:
            - link "Restaurants et tables" [ref=e329] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e330]:
        - paragraph [ref=e331]: Mon compte
        - list [ref=e332]:
          - listitem [ref=e333]:
            - link "Mes billets" [ref=e334] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e335]:
            - link "Mes commandes" [ref=e336] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e337]:
            - link "Notifications" [ref=e338] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e339]:
            - link "Mon profil" [ref=e340] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e341]:
        - paragraph [ref=e342]: Professionnels
        - list [ref=e343]:
          - listitem [ref=e344]:
            - link "Vendre mes billets" [ref=e345] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e346]:
            - link "Proposer ma salle ou mon restaurant" [ref=e347] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e348]:
        - paragraph [ref=e349]: Event Village
        - list [ref=e350]:
          - listitem [ref=e351]:
            - link "Aide et contact" [ref=e352] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e353]:
            - link "Conditions générales" [ref=e354] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e355]:
            - link "Confidentialité" [ref=e356] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e357]:
            - link "Mentions légales" [ref=e358] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e359]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e360]
  - dialog [ref=e363]:
    - generic [ref=e364]:
      - generic [ref=e370]:
        - heading "Paiement sécurisé" [level=2] [ref=e371]
        - paragraph [ref=e372]: Mobile Money, par SamirPay
      - button "Fermer" [ref=e373] [cursor=pointer]
    - generic [ref=e379]:
      - group "Payer avec" [ref=e380]:
        - generic [ref=e381]: Payer avec *
        - generic [ref=e382]:
          - generic [ref=e383] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=e384]
            - generic [ref=e387]:
              - generic [ref=e388]: Wave
              - generic [ref=e389]: Mobile Money
          - generic [ref=e390] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [checked] [ref=e391]
            - generic [ref=e394]:
              - generic [ref=e395]: Orange Money
              - generic [ref=e396]: Mobile Money
      - generic [ref=e400]:
        - generic [ref=e401]: Numéro Orange Money du payeur *
        - generic [ref=e402]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Orange Money du payeur" [ref=e403]:
            - /placeholder: 77 123 45 67
            - text: 78 123 45 67
        - paragraph [ref=e407]: Numéro de votre dernier paiement sur ce téléphone. Modifiez-le si un autre compte Orange Money paie.
        - status [ref=e408]:
          - text: Le paiement sera demandé au
          - generic [ref=e409]: +221 78 123 45 67
          - text: .
      - generic [ref=e410]:
        - generic [ref=e411]:
          - paragraph [ref=e412]: Récapitulatif
          - paragraph [ref=e413]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=e414]:
          - generic [ref=e415]:
            - term [ref=e416]: Prix des billets
            - definition [ref=e417]: 5 000 F CFA
          - generic [ref=e418]:
            - term [ref=e419]: Frais de service (5 %)
            - definition [ref=e420]: 250 F CFA
          - generic [ref=e421]:
            - term [ref=e422]: Total à payer
            - definition [ref=e423]: 5 250 F CFA
      - list [ref=e424]:
        - listitem [ref=e425]:
          - generic [ref=e428]:
            - text: Vous validerez ensuite le paiement dans Orange Money, depuis le
            - generic [ref=e429]: +221 78 123 45 67
            - text: .
        - listitem [ref=e430]:
          - generic [ref=e434]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=e435]:
          - generic [ref=e438]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=e439]:
        - generic [ref=e443]:
          - paragraph [ref=e444]: Pas de rétractation
          - paragraph [ref=e445]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=e446]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=e447]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=e448] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=e449] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0)." [ref=e450]
          - generic [ref=e451]:
            - text: J’accepte les
            - link "conditions générales" [ref=e452]:
              - /url: /conditions
            - text: (version 1.0).
        - generic [ref=e453] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=e454]
          - generic [ref=e455]: Je comprends qu’il n’y a pas de droit de rétractation.
      - paragraph [ref=e456]:
        - generic [ref=e460]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
      - generic [ref=e461]:
        - generic [ref=e462]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs avec Orange Money" [disabled] [ref=e463]
        - generic [ref=e466]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, ou appuyez sur Entrée.
        - paragraph [ref=e467]:
          - generic [ref=e470]: Cochez les conditions ci-dessus pour payer.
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
      |                                                                   ^ Error: contrôles bloquants de paiement-rapide__mobile__clair.png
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