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
        - region [ref=e45]:
          - generic [ref=e47]:
            - link "Retour aux événements" [ref=e48] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e51]: Retour
            - generic [ref=e52]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e53] [cursor=pointer]'
              - button "Partager l’événement" [ref=e56] [cursor=pointer]
          - generic [ref=e63]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e65]
            - generic [ref=e66]:
              - generic [ref=e67]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e70]
              - paragraph [ref=e71]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=e72]:
                - listitem [ref=e73]:
                  - generic [ref=e76]:
                    - generic [ref=e77]: Mercredi 16 décembre 2026 à 15:30
                    - generic [ref=e78]: Jusqu’à 20:30
                - listitem [ref=e79]:
                  - generic [ref=e83]:
                    - generic [ref=e84]: Esplanade de la Corniche Ouest
                    - generic [ref=e85]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=e87]:
                - generic [aria-hidden] [ref=e91]: Commence dans 18 min 41 s
                - generic [ref=e92]: Commence dans 19 minutes
        - generic [ref=e94]:
          - article [ref=e95]:
            - list "Infos de l’événement" [ref=e96]:
              - listitem [ref=e97]:
                - generic [ref=e101]:
                  - paragraph [ref=e102]: Billet dans l’application
                  - paragraph [ref=e103]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=e104]:
              - heading "À propos" [level=2] [ref=e105]
              - paragraph [ref=e106]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=e107]:
              - heading "Programme" [level=2] [ref=e108]
              - list [ref=e109]:
                - listitem [ref=e110]:
                  - generic [ref=e112]:
                    - paragraph [ref=e113]: 19:30
                    - generic [ref=e114]: Activité
                  - paragraph [ref=e116]: Ouverture des portes
                - listitem [ref=e117]:
                  - generic [ref=e119]:
                    - paragraph [ref=e120]: 20:30
                    - generic [ref=e121]: Artiste
                  - paragraph [ref=e123]: Première partie
                  - paragraph [ref=e124]: Troupe Kër Gëstu
                - listitem [ref=e125]:
                  - generic [ref=e127]:
                    - paragraph [ref=e128]: 22:00
                    - generic [ref=e129]: Artiste
                  - paragraph [ref=e131]: Grand cercle de sabar
                  - paragraph [ref=e132]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=e133]:
                  - generic [ref=e135]:
                    - paragraph [ref=e136]: 23:30
                    - generic [ref=e137]: Activité
                  - paragraph [ref=e139]: Bœuf final avec le public
            - region [ref=e140]:
              - heading "Lieu et accès" [level=2] [ref=e141]
              - generic [ref=e142]:
                - paragraph [ref=e143]: Esplanade de la Corniche Ouest
                - paragraph [ref=e144]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=e145]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e152]:
                  - generic [ref=e153]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=e157] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e162] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=e172]:
                - generic [ref=e179]:
                  - paragraph [ref=e180]: Stationnement
                  - generic [ref=e181]: Stationnement surveillé à proximité.
                - generic [ref=e187]:
                  - paragraph [ref=e188]: Paiement
                  - generic [ref=e189]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=e195]:
                  - paragraph [ref=e196]: Règlement et consignes
                  - generic [ref=e197]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=e198]:
              - generic [ref=e200]:
                - paragraph [ref=e201]: Organisateur
                - paragraph [ref=e202]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=e203] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=e206]: ": Baobab Scène"
            - paragraph [ref=e207]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e208] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5b8c873-b157-4218-9c4d-b94745f8e389
          - complementary [ref=e209]:
            - generic [ref=e210]:
              - generic [ref=e212]:
                - heading "Billetterie" [level=2] [ref=e213]
                - paragraph [ref=e214]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=e215]:
                - listitem [ref=e216]:
                  - generic [ref=e218]:
                    - generic [ref=e219]:
                      - heading "VIP" [level=3] [ref=e220]
                      - paragraph [ref=e221]: 15 000 F CFA
                      - paragraph [ref=e222]: Frais de service en plus
                      - paragraph [ref=e223]: Disponible
                      - paragraph [ref=e224]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=e225]:
                      - button "Retirer un billet VIP" [disabled] [ref=e226]
                      - status [ref=e229]: "0"
                      - button "Ajouter un billet VIP" [ref=e230] [cursor=pointer]
                - listitem [ref=e233]:
                  - generic [ref=e235]:
                    - generic [ref=e236]:
                      - heading "Standard" [level=3] [ref=e237]
                      - paragraph [ref=e238]: 5 000 F CFA
                      - paragraph [ref=e239]: Frais de service en plus
                      - paragraph [ref=e240]: Disponible
                      - paragraph [ref=e241]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=e242]:
                      - button "Retirer un billet Standard" [ref=e243] [cursor=pointer]
                      - status [ref=e246]: "1"
                      - button "Ajouter un billet Standard" [ref=e247] [cursor=pointer]
                  - paragraph [ref=e250]: "1 × 5 000 F CFA : 5 000 F CFA"
              - generic [ref=e251]:
                - generic [ref=e252]:
                  - generic [ref=e253]:
                    - term [ref=e254]: Billets
                    - definition [ref=e255]: 5 000 F CFA
                  - generic [ref=e256]:
                    - term [ref=e257]: Frais de service
                    - definition [ref=e258]: 250 F CFA
                - generic [ref=e259]:
                  - generic [ref=e260]: Total (1 billet)
                  - generic [ref=e261]: 5 250 F CFA
                - button "Acheter 1 billet (5 250 F CFA)" [ref=e262] [cursor=pointer]
                - paragraph [ref=e267]: Frais de service inclus dans le total, affiché avant le paiement.
              - generic [ref=e268]:
                - paragraph [ref=e269]:
                  - generic [ref=e270]: Payer avec
                  - generic [ref=e271]: Wave
                  - generic [ref=e273]: ou
                  - generic [ref=e274]: Orange Money
                - paragraph [ref=e276]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=e280]:
                  - generic [ref=e284]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
            - region "Achat des billets" [ref=e286]:
              - generic [ref=e287]:
                - generic [ref=e288]:
                  - paragraph [ref=e289]: 1 × Standard
                  - paragraph [ref=e290]: 5 250 F CFA
                - button "Acheter (1)" [ref=e291] [cursor=pointer]
  - contentinfo [ref=e294]:
    - heading "Pied de page" [level=2] [ref=e295]
    - navigation "Aide" [ref=e297]:
      - list [ref=e298]:
        - listitem [ref=e299]:
          - link "Aide" [ref=e300] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e302]:
          - link "Conditions" [ref=e303] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e304]:
          - link "Confidentialité" [ref=e305] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e306]:
          - link "Mentions légales" [ref=e307] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e308]:
      - generic [ref=e309]: © Event Village 2026
  - alert [ref=e310]
  - dialog [ref=e313]:
    - generic [ref=e314]:
      - generic [ref=e320]:
        - heading "Paiement sécurisé" [level=2] [ref=e321]
        - paragraph [ref=e322]: Mobile Money, par SamirPay
      - button "Fermer" [ref=e323] [cursor=pointer]
    - generic [ref=e329]:
      - group "Payer avec" [ref=e330]:
        - generic [ref=e331]: Payer avec *
        - generic [ref=e332]:
          - generic [ref=e333] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=e334]
            - generic [ref=e337]:
              - generic [ref=e338]: Wave
              - generic [ref=e339]: Mobile Money
          - generic [ref=e343] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [checked] [ref=e344]
            - generic [ref=e347]:
              - generic [ref=e348]: Orange Money
              - generic [ref=e349]: Mobile Money
      - generic [ref=e353]:
        - generic [ref=e354]: Numéro Orange Money du payeur *
        - generic [ref=e355]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Orange Money du payeur" [ref=e356]:
            - /placeholder: 77 123 45 67
            - text: 78 123 45 67
        - paragraph [ref=e360]: Numéro de votre dernier paiement sur ce téléphone. Modifiez-le si un autre compte Orange Money paie.
        - status [ref=e361]:
          - text: Le paiement sera demandé au
          - generic [ref=e362]: +221 78 123 45 67
          - text: .
      - generic [ref=e363]:
        - generic [ref=e364]:
          - paragraph [ref=e365]: Récapitulatif
          - paragraph [ref=e366]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=e367]:
          - generic [ref=e368]:
            - term [ref=e369]: Prix des billets
            - definition [ref=e370]: 5 000 F CFA
          - generic [ref=e371]:
            - term [ref=e372]: Frais de service (5 %)
            - definition [ref=e373]: 250 F CFA
          - generic [ref=e374]:
            - term [ref=e375]: Total à payer
            - definition [ref=e376]: 5 250 F CFA
      - list [ref=e377]:
        - listitem [ref=e378]:
          - generic [ref=e381]:
            - text: Vous validerez ensuite le paiement dans Orange Money, depuis le
            - generic [ref=e382]: +221 78 123 45 67
            - text: .
        - listitem [ref=e383]:
          - generic [ref=e387]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=e388]:
          - generic [ref=e391]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=e392]:
        - generic [ref=e396]:
          - paragraph [ref=e397]: Pas de rétractation
          - paragraph [ref=e398]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=e399]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=e400]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=e401] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=e402] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus)." [ref=e403]
          - generic [ref=e404]: J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus).
        - generic [ref=e405] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=e406]
          - generic [ref=e407]: Je comprends qu’il n’y a pas de droit de rétractation.
      - paragraph [ref=e408]:
        - generic [ref=e412]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
      - generic [ref=e413]:
        - generic [ref=e414]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs avec Orange Money" [disabled] [ref=e415]
        - button "Confirmer le paiement" [disabled] [ref=e418]
        - generic [ref=e420]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, utilisez le bouton « Confirmer le paiement », ou appuyez sur Entrée.
        - paragraph [ref=e421]:
          - generic [ref=e424]: Cochez les conditions ci-dessus pour payer.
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