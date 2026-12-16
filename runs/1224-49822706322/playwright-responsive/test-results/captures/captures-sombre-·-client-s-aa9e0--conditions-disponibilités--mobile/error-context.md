# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> salles-fiche — Fiche d’une salle validée (photo, équipements, conditions, disponibilités)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-fiche__mobile__sombre.png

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
        - link "Toutes les salles" [ref=e45] [cursor=pointer]:
          - /url: /halls
        - generic [ref=e50]:
          - article [ref=e51]:
            - region "Photos de la salle Salle des Fromagers" [ref=e52]:
              - generic [ref=e53]:
                - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=e55]
                - button "Voir la photo 1 sur 1 en plein écran" [ref=e56]
                - button "Voir les photos en plein écran" [ref=e58] [cursor=pointer]
            - generic [ref=e65]:
              - heading "Salle des Fromagers" [level=1] [ref=e66]
              - paragraph [ref=e67]:
                - generic [ref=e71]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - paragraph [ref=e72]:
                - generic [ref=e73]: Proposée par
                - link "Baobab Scène" [ref=e74] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e75]:
              - listitem [ref=e76]:
                - generic [ref=e83]:
                  - paragraph [ref=e84]: Jusqu’à 350 invités
                  - paragraph [ref=e85]: Capacité indiquée par la salle
              - listitem [ref=e86]:
                - generic [ref=e91]:
                  - paragraph [ref=e92]: 450 000 F CFA par jour
                  - paragraph [ref=e93]: ou 60 000 F CFA par heure
            - link "Choisir une date et réserver" [ref=e94] [cursor=pointer]:
              - /url: "#reserver"
            - region [ref=e96]:
              - heading "À propos de la salle" [level=2] [ref=e97]
              - paragraph [ref=e98]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
            - region [ref=e99]:
              - heading "Équipements" [level=2] [ref=e100]
              - list [ref=e101]:
                - listitem [ref=e102]:
                  - generic [ref=e105]: Climatisation
                - listitem [ref=e106]:
                  - generic [ref=e109]: Sonorisation
                - listitem [ref=e110]:
                  - generic [ref=e113]: Scène
                - listitem [ref=e114]:
                  - generic [ref=e117]: Piste de danse
                - listitem [ref=e118]:
                  - generic [ref=e121]: Cuisine équipée
                - listitem [ref=e122]:
                  - generic [ref=e125]: Parking surveillé
                - listitem [ref=e126]:
                  - generic [ref=e129]: Groupe électrogène
                - listitem [ref=e130]:
                  - generic [ref=e133]: Terrasse
            - region [ref=e134]:
              - heading "Adresse" [level=2] [ref=e135]
              - paragraph [ref=e136]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - generic [ref=e137]:
                - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=e144]:
                  - generic [ref=e145]: Salle des Fromagers
                - button "Afficher la carte" [ref=e149] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e154] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
            - region [ref=e164]:
              - heading "Paiement et annulation" [level=2] [ref=e165]
              - generic [ref=e166]:
                - generic [ref=e167]:
                  - heading "Acompte" [level=3] [ref=e168]
                  - paragraph [ref=e169]: Acompte de 40 % du prix, plus sa part des frais de service.
                - generic [ref=e170]:
                  - heading "Solde" [level=3] [ref=e171]
                  - paragraph [ref=e172]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                - generic [ref=e173]:
                  - heading "Délai pour payer" [level=3] [ref=e174]
                  - paragraph [ref=e175]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                - generic [ref=e176]:
                  - heading "Frais de service" [level=3] [ref=e177]
                  - paragraph [ref=e178]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                - generic [ref=e179]:
                  - heading "Conditions d’annulation" [level=3] [ref=e180]
                  - paragraph [ref=e181]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=e182]:
              - heading "Disponibilités" [level=2] [ref=e183]
              - generic [ref=e185]:
                - generic [ref=e186]:
                  - button "Mois précédent" [disabled] [ref=e187]
                  - heading "Décembre 2026" [level=3] [ref=e191]
                  - button "Mois suivant" [ref=e192] [cursor=pointer]
                - list "Jours de Décembre 2026" [ref=e197]:
                  - listitem [ref=e198]:
                    - button "Mercredi 16 décembre 2026, aujourd’hui, libre" [ref=e199] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e201]: mer.
                      - generic [aria-hidden] [ref=e202]: "16"
                  - listitem [ref=e205]:
                    - button "Jeudi 17 décembre 2026, libre" [ref=e206] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e208]: jeu.
                      - generic [aria-hidden] [ref=e209]: "17"
                  - listitem [ref=e212]:
                    - button "Vendredi 18 décembre 2026, libre" [ref=e213] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e215]: ven.
                      - generic [aria-hidden] [ref=e216]: "18"
                  - listitem [ref=e219]:
                    - button "Samedi 19 décembre 2026, libre" [ref=e220] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e222]: sam.
                      - generic [aria-hidden] [ref=e223]: "19"
                  - listitem [ref=e226]:
                    - button "Dimanche 20 décembre 2026, libre" [ref=e227] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e229]: dim.
                      - generic [aria-hidden] [ref=e230]: "20"
                  - listitem [ref=e233]:
                    - button "Lundi 21 décembre 2026, libre" [ref=e234] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e236]: lun.
                      - generic [aria-hidden] [ref=e237]: "21"
                  - listitem [ref=e240]:
                    - button "Mardi 22 décembre 2026, libre" [ref=e241] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e243]: mar.
                      - generic [aria-hidden] [ref=e244]: "22"
                  - listitem [ref=e247]:
                    - button "Mercredi 23 décembre 2026, libre" [ref=e248] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e250]: mer.
                      - generic [aria-hidden] [ref=e251]: "23"
                  - listitem [ref=e254]:
                    - button "Jeudi 24 décembre 2026, libre" [ref=e255] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e257]: jeu.
                      - generic [aria-hidden] [ref=e258]: "24"
                  - listitem [ref=e261]:
                    - button "Vendredi 25 décembre 2026, libre" [ref=e262] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e264]: ven.
                      - generic [aria-hidden] [ref=e265]: "25"
                  - listitem [ref=e268]:
                    - button "Samedi 26 décembre 2026, libre" [ref=e269] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e271]: sam.
                      - generic [aria-hidden] [ref=e272]: "26"
                  - listitem [ref=e275]:
                    - button "Dimanche 27 décembre 2026, libre" [ref=e276] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e278]: dim.
                      - generic [aria-hidden] [ref=e279]: "27"
                  - listitem [ref=e282]:
                    - button "Lundi 28 décembre 2026, libre" [ref=e283] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e285]: lun.
                      - generic [aria-hidden] [ref=e286]: "28"
                  - listitem [ref=e289]:
                    - button "Mardi 29 décembre 2026, libre" [ref=e290] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e292]: mar.
                      - generic [aria-hidden] [ref=e293]: "29"
                  - listitem [ref=e296]:
                    - button "Mercredi 30 décembre 2026, libre" [ref=e297] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e299]: mer.
                      - generic [aria-hidden] [ref=e300]: "30"
                  - listitem [ref=e303]:
                    - button "Jeudi 31 décembre 2026, libre" [ref=e304] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e306]: jeu.
                      - generic [aria-hidden] [ref=e307]: "31"
                - list "Légende du calendrier" [ref=e310]:
                  - listitem [ref=e311]:
                    - generic [ref=e313]: "5"
                    - text: Libre
                  - listitem [ref=e316]:
                    - generic [ref=e318]: "5"
                    - text: Pris en partie (à l’heure)
                  - listitem [ref=e322]:
                    - generic [ref=e324]: "5"
                    - text: Déjà réservé
                  - listitem [ref=e328]:
                    - generic [ref=e330]: "5"
                    - text: Passé
                  - listitem [ref=e332]:
                    - generic [ref=e334]: "5"
                    - text: Votre date
                  - listitem [ref=e338]:
                    - generic [aria-hidden] [ref=e339]: "5"
                    - text: Aujourd’hui
            - paragraph [ref=e340]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e341] [cursor=pointer]:
                - /url: /signaler?type=HALL&id=cdd93089-b649-4257-b328-1f11fb27f96a
          - complementary [ref=e342]:
            - generic [ref=e343]:
              - generic [ref=e344]:
                - heading "Réserver la salle" [level=2] [ref=e345]
                - paragraph [ref=e346]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
              - group "Durée de la location" [ref=e347]:
                - button "À la journée" [pressed] [ref=e348] [cursor=pointer]
                - button "À l’heure" [ref=e353] [cursor=pointer]
              - generic [ref=e357]:
                - generic [ref=e358]:
                  - generic [ref=e359]: Date
                  - textbox "Date" [ref=e361]
                  - paragraph [ref=e362]: Ou touchez un jour libre du calendrier.
                - generic [ref=e363]:
                  - generic [ref=e364]: Nombre de jours
                  - combobox "Nombre de jours" [ref=e367] [cursor=pointer]:
                    - option "1 jour" [selected]
                    - option "2 jours"
                    - option "3 jours"
                    - option "4 jours"
                    - option "5 jours"
                    - option "6 jours"
                    - option "7 jours"
                    - option "8 jours"
                    - option "9 jours"
                    - option "10 jours"
                    - option "11 jours"
                    - option "12 jours"
                    - option "13 jours"
                    - option "14 jours"
                    - option "15 jours"
                    - option "16 jours"
                    - option "17 jours"
                    - option "18 jours"
                    - option "19 jours"
                    - option "20 jours"
                    - option "21 jours"
                    - option "22 jours"
                    - option "23 jours"
                    - option "24 jours"
                    - option "25 jours"
                    - option "26 jours"
                    - option "27 jours"
                    - option "28 jours"
                    - option "29 jours"
                    - option "30 jours"
              - status [ref=e368]
              - paragraph [ref=e370]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
              - generic [ref=e371]:
                - button "Réserver et payer l’acompte" [disabled] [ref=e372]
                - paragraph [ref=e374]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
  - contentinfo [ref=e376]:
    - heading "Pied de page" [level=2] [ref=e377]
    - navigation "Aide" [ref=e379]:
      - list [ref=e380]:
        - listitem [ref=e381]:
          - link "Aide" [ref=e382] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e384]:
          - link "Conditions" [ref=e385] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e386]:
          - link "Confidentialité" [ref=e387] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e388]:
          - link "Mentions légales" [ref=e389] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e390]:
      - generic [ref=e391]: © Event Village 2026
  - alert [ref=e392]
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
      |                                                                   ^ Error: contrôles bloquants de salles-fiche__mobile__sombre.png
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