# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-rapide — Paiement — achat rapide (dernier opérateur et numéro de l’appareil proposés)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-rapide__ordinateur__sombre.png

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
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e48]:
        - region [ref=e49]:
          - generic [ref=e51]:
            - link "Retour aux événements" [ref=e52] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e55]: Retour aux événements
            - generic [ref=e56]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e57] [cursor=pointer]'
              - button "Partager l’événement" [ref=e60] [cursor=pointer]:
                - generic [aria-hidden] [ref=e67]: Partager
          - generic [ref=e68]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e70]
            - generic [ref=e71]:
              - generic [ref=e72]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e75]
              - paragraph [ref=e76]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=e77]:
                - listitem [ref=e78]:
                  - generic [ref=e81]:
                    - generic [ref=e82]: Mercredi 16 décembre 2026 à 15:30
                    - generic [ref=e83]: Jusqu’à 20:30
                - listitem [ref=e84]:
                  - generic [ref=e88]:
                    - generic [ref=e89]: Esplanade de la Corniche Ouest
                    - generic [ref=e90]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=e92]:
                - generic [aria-hidden] [ref=e96]: Commence dans 9 min 06 s
                - generic [ref=e97]: Commence dans 10 minutes
        - generic [ref=e99]:
          - article [ref=e100]:
            - list "Infos de l’événement" [ref=e101]:
              - listitem [ref=e102]:
                - generic [ref=e106]:
                  - paragraph [ref=e107]: Billet dans l’application
                  - paragraph [ref=e108]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=e109]:
              - heading "À propos" [level=2] [ref=e110]
              - paragraph [ref=e111]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=e112]:
              - heading "Programme" [level=2] [ref=e113]
              - list [ref=e114]:
                - listitem [ref=e115]:
                  - generic [ref=e117]:
                    - paragraph [ref=e118]: 19:30
                    - generic [ref=e119]: Activité
                  - paragraph [ref=e121]: Ouverture des portes
                - listitem [ref=e122]:
                  - generic [ref=e124]:
                    - paragraph [ref=e125]: 20:30
                    - generic [ref=e126]: Artiste
                  - paragraph [ref=e128]: Première partie
                  - paragraph [ref=e129]: Troupe Kër Gëstu
                - listitem [ref=e130]:
                  - generic [ref=e132]:
                    - paragraph [ref=e133]: 22:00
                    - generic [ref=e134]: Artiste
                  - paragraph [ref=e136]: Grand cercle de sabar
                  - paragraph [ref=e137]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=e138]:
                  - generic [ref=e140]:
                    - paragraph [ref=e141]: 23:30
                    - generic [ref=e142]: Activité
                  - paragraph [ref=e144]: Bœuf final avec le public
            - region [ref=e145]:
              - heading "Lieu et accès" [level=2] [ref=e146]
              - generic [ref=e147]:
                - paragraph [ref=e148]: Esplanade de la Corniche Ouest
                - paragraph [ref=e149]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=e150]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e157]:
                  - generic [ref=e158]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=e162] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e167] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=e177]:
                - generic [ref=e184]:
                  - paragraph [ref=e185]: Stationnement
                  - generic [ref=e186]: Stationnement surveillé à proximité.
                - generic [ref=e192]:
                  - paragraph [ref=e193]: Paiement
                  - generic [ref=e194]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=e200]:
                  - paragraph [ref=e201]: Règlement et consignes
                  - generic [ref=e202]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=e203]:
              - generic [ref=e205]:
                - paragraph [ref=e206]: Organisateur
                - paragraph [ref=e207]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=e208] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=e211]: ": Baobab Scène"
            - paragraph [ref=e212]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e213] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5b8c873-b157-4218-9c4d-b94745f8e389
          - complementary [ref=e214]:
            - generic [ref=e215]:
              - generic [ref=e217]:
                - heading "Billetterie" [level=2] [ref=e218]
                - paragraph [ref=e219]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=e220]:
                - listitem [ref=e221]:
                  - generic [ref=e223]:
                    - generic [ref=e224]:
                      - heading "VIP" [level=3] [ref=e225]
                      - paragraph [ref=e226]: 15 000 F CFA
                      - paragraph [ref=e227]: Frais de service en plus
                      - paragraph [ref=e228]: Disponible
                      - paragraph [ref=e229]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=e230]:
                      - button "Retirer un billet VIP" [disabled] [ref=e231]
                      - status [ref=e234]: "0"
                      - button "Ajouter un billet VIP" [ref=e235] [cursor=pointer]
                - listitem [ref=e238]:
                  - generic [ref=e240]:
                    - generic [ref=e241]:
                      - heading "Standard" [level=3] [ref=e242]
                      - paragraph [ref=e243]: 5 000 F CFA
                      - paragraph [ref=e244]: Frais de service en plus
                      - paragraph [ref=e245]: Disponible
                      - paragraph [ref=e246]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=e247]:
                      - button "Retirer un billet Standard" [ref=e248] [cursor=pointer]
                      - status [ref=e251]: "1"
                      - button "Ajouter un billet Standard" [ref=e252] [cursor=pointer]
                  - paragraph [ref=e255]: "1 × 5 000 F CFA : 5 000 F CFA"
              - generic [ref=e256]:
                - generic [ref=e257]:
                  - generic [ref=e258]:
                    - term [ref=e259]: Billets
                    - definition [ref=e260]: 5 000 F CFA
                  - generic [ref=e261]:
                    - term [ref=e262]: Frais de service
                    - definition [ref=e263]: 250 F CFA
                - generic [ref=e264]:
                  - generic [ref=e265]: Total (1 billet)
                  - generic [ref=e266]: 5 250 F CFA
                - button "Acheter 1 billet (5 250 F CFA)" [ref=e267] [cursor=pointer]
                - paragraph [ref=e272]: Frais de service inclus dans le total, affiché avant le paiement.
              - generic [ref=e273]:
                - paragraph [ref=e274]:
                  - generic [ref=e275]: Payer avec
                  - generic [ref=e276]: Wave
                  - generic [ref=e278]: ou
                  - generic [ref=e279]: Orange Money
                - paragraph [ref=e281]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=e285]:
                  - generic [ref=e289]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=e291]:
    - heading "Pied de page" [level=2] [ref=e292]
    - generic [ref=e293]:
      - generic [ref=e294]:
        - paragraph [ref=e295]: Event Village
        - paragraph [ref=e296]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e297]:
        - paragraph [ref=e298]: Sortir
        - list [ref=e299]:
          - listitem [ref=e300]:
            - link "Explorer" [ref=e301] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e302]:
            - link "Ce week-end" [ref=e303] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e304]:
            - link "Gratuits" [ref=e305] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e306]:
        - paragraph [ref=e307]: Réserver
        - list [ref=e308]:
          - listitem [ref=e309]:
            - link "Salles de fête" [ref=e310] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e311]:
            - link "Restaurants et tables" [ref=e312] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e313]:
        - paragraph [ref=e314]: Professionnels
        - list [ref=e315]:
          - listitem [ref=e316]:
            - link "Vendre mes billets" [ref=e317] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e318]:
            - link "Proposer ma salle" [ref=e319] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e320]:
        - paragraph [ref=e321]: Aide
        - list [ref=e322]:
          - listitem [ref=e323]:
            - link "Aide et contact" [ref=e324] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e326]:
            - link "Conditions" [ref=e327] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e328]:
            - link "Confidentialité" [ref=e329] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e330]:
            - link "Mentions légales" [ref=e331] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e332]:
      - generic [ref=e333]: © Event Village 2026
  - alert [ref=e334]
  - dialog [ref=e337]:
    - generic [ref=e338]:
      - generic [ref=e344]:
        - heading "Paiement sécurisé" [level=2] [ref=e345]
        - paragraph [ref=e346]: Mobile Money, par SamirPay
      - button "Fermer" [ref=e347] [cursor=pointer]
    - generic [ref=e353]:
      - group "Payer avec" [ref=e354]:
        - generic [ref=e355]: Payer avec *
        - generic [ref=e356]:
          - generic [ref=e357] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=e358]
            - generic [ref=e361]:
              - generic [ref=e362]: Wave
              - generic [ref=e363]: Mobile Money
          - generic [ref=e367] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [checked] [ref=e368]
            - generic [ref=e371]:
              - generic [ref=e372]: Orange Money
              - generic [ref=e373]: Mobile Money
      - generic [ref=e377]:
        - generic [ref=e378]: Numéro Orange Money du payeur *
        - generic [ref=e379]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Orange Money du payeur" [ref=e380]:
            - /placeholder: 77 123 45 67
            - text: 78 123 45 67
        - paragraph [ref=e384]: Numéro de votre dernier paiement sur ce téléphone. Modifiez-le si un autre compte Orange Money paie.
        - status [ref=e385]:
          - text: Le paiement sera demandé au
          - generic [ref=e386]: +221 78 123 45 67
          - text: .
      - generic [ref=e387]:
        - generic [ref=e388]:
          - paragraph [ref=e389]: Récapitulatif
          - paragraph [ref=e390]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=e391]:
          - generic [ref=e392]:
            - term [ref=e393]: Prix des billets
            - definition [ref=e394]: 5 000 F CFA
          - generic [ref=e395]:
            - term [ref=e396]: Frais de service (5 %)
            - definition [ref=e397]: 250 F CFA
          - generic [ref=e398]:
            - term [ref=e399]: Total à payer
            - definition [ref=e400]: 5 250 F CFA
      - list [ref=e401]:
        - listitem [ref=e402]:
          - generic [ref=e405]:
            - text: Vous validerez ensuite le paiement dans Orange Money, depuis le
            - generic [ref=e406]: +221 78 123 45 67
            - text: .
        - listitem [ref=e407]:
          - generic [ref=e411]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=e412]:
          - generic [ref=e415]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=e416]:
        - generic [ref=e420]:
          - paragraph [ref=e421]: Pas de rétractation
          - paragraph [ref=e422]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=e423]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=e424]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=e425] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=e426] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus)." [ref=e427]
          - generic [ref=e428]: J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus).
        - generic [ref=e429] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=e430]
          - generic [ref=e431]: Je comprends qu’il n’y a pas de droit de rétractation.
      - paragraph [ref=e432]:
        - generic [ref=e436]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
      - generic [ref=e437]:
        - generic [ref=e438]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs avec Orange Money" [disabled] [ref=e439]
        - button "Confirmer le paiement" [disabled] [ref=e442]
        - generic [ref=e444]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, utilisez le bouton « Confirmer le paiement », ou appuyez sur Entrée.
        - paragraph [ref=e445]:
          - generic [ref=e448]: Cochez les conditions ci-dessus pour payer.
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
      |                                                                   ^ Error: contrôles bloquants de paiement-rapide__ordinateur__sombre.png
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