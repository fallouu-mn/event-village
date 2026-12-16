# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> fiche-paiement-en-attente — Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de fiche-paiement-en-attente__mobile__sombre.png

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
        - region [ref=e45]:
          - generic [ref=e47]:
            - link "Retour aux événements" [ref=e48] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e51]: Retour
            - generic [ref=e52]:
              - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e53] [cursor=pointer]'
              - button "Partager l’événement" [ref=e56] [cursor=pointer]
          - generic [ref=e63]:
            - img "Affiche de l’événement Gala des entrepreneurs du Saloum" [ref=e65]
            - generic [ref=e66]:
              - generic [ref=e67]: Salles & Réceptions
              - heading "Gala des entrepreneurs du Saloum" [level=1] [ref=e70]
              - paragraph [ref=e71]: Organisé par Saloum Culture
              - list "Date et lieu" [ref=e72]:
                - listitem [ref=e73]:
                  - generic [ref=e76]:
                    - generic [ref=e77]: Mercredi 6 janvier 2027 à 19:30
                    - generic [ref=e78]: Jusqu’au jeudi 7 janvier à 00:30
                - listitem [ref=e79]:
                  - generic [ref=e83]:
                    - generic [ref=e84]: Salle des Palétuviers
                    - generic [ref=e85]: Salle des Palétuviers, Kaolack · Kaolack
        - generic [ref=e87]:
          - status [ref=e88]:
            - generic [ref=e94]:
              - paragraph [ref=e95]: Un paiement est déjà en attente pour cet événement
              - generic [ref=e96]:
                - paragraph [ref=e97]:
                  - text: Paiement de 10 500 F CFA par Orange Money à valider avant
                  - time [ref=e98]: 18:44
                  - text: ". Un seul paiement à la fois pour cet événement : suivez celui-ci, ou annulez-le pour en lancer un autre."
                - paragraph [ref=e99]:
                  - generic [aria-hidden] [ref=e103]: 3 h 33 min 37 s pour finir le paiement
                  - generic [ref=e104]: 3 heures et 34 minutes pour finir le paiement
            - generic [ref=e106]:
              - link "Suivre le paiement" [ref=e107] [cursor=pointer]:
                - /url: /paiement/c76bdba3-daed-433b-ab83-723560dff343
              - button "Annuler ce paiement" [ref=e109] [cursor=pointer]
          - generic [ref=e111]:
            - article [ref=e112]:
              - list "Infos de l’événement" [ref=e113]:
                - listitem [ref=e114]:
                  - generic [ref=e118]:
                    - paragraph [ref=e119]: Billet dans l’application
                    - paragraph [ref=e120]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e121]:
                - heading "À propos" [level=2] [ref=e122]
                - paragraph [ref=e123]: Dîner de gala et remise des trophées de l’entrepreneuriat local. Tenue de soirée souhaitée.
              - region [ref=e124]:
                - heading "Programme" [level=2] [ref=e125]
                - list [ref=e126]:
                  - listitem [ref=e127]:
                    - generic [ref=e129]:
                      - paragraph [ref=e130]: 19:30
                      - generic [ref=e131]: Activité
                    - paragraph [ref=e133]: Cocktail d’accueil
                  - listitem [ref=e134]:
                    - generic [ref=e136]:
                      - paragraph [ref=e137]: 20:30
                      - generic [ref=e138]: Intervenant
                    - paragraph [ref=e140]: Discours d’ouverture
                    - paragraph [ref=e141]: Chambre des métiers (représentant)
                  - listitem [ref=e142]:
                    - generic [ref=e144]:
                      - paragraph [ref=e145]: 21:30
                      - generic [ref=e146]: Activité
                    - paragraph [ref=e148]: Remise des trophées
              - region [ref=e149]:
                - heading "Lieu et accès" [level=2] [ref=e150]
                - generic [ref=e151]:
                  - paragraph [ref=e152]: Salle des Palétuviers
                  - paragraph [ref=e153]: Salle des Palétuviers, Kaolack · Kaolack
                - generic [ref=e154]:
                  - img "Gala des entrepreneurs du Saloum, Salle des Palétuviers" [ref=e161]:
                    - generic [ref=e162]: Gala des entrepreneurs du S…
                  - button "Afficher la carte" [ref=e166] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e171] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.1652,-16.0758
                - generic [ref=e181]:
                  - generic [ref=e188]:
                    - paragraph [ref=e189]: Stationnement
                    - generic [ref=e190]: Stationnement surveillé à proximité.
                  - generic [ref=e196]:
                    - paragraph [ref=e197]: Paiement
                    - generic [ref=e198]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                  - generic [ref=e204]:
                    - paragraph [ref=e205]: Règlement et consignes
                    - generic [ref=e206]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e207]:
                - generic [ref=e209]:
                  - paragraph [ref=e210]: Organisateur
                  - paragraph [ref=e211]: Saloum Culture
                - 'link "Voir sa page : Saloum Culture" [ref=e212] [cursor=pointer]':
                  - /url: /p/saloum-culture
                  - text: Voir sa page
                  - generic [ref=e215]: ": Saloum Culture"
              - paragraph [ref=e216]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e217] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=4e7bc337-0052-4455-87db-0c06e0bb73ea
            - complementary [ref=e218]:
              - generic [ref=e219]:
                - generic [ref=e221]:
                  - heading "Billetterie" [level=2] [ref=e222]
                  - paragraph [ref=e223]: "Choisissez vos billets : places mises à jour en direct."
                - list "Catégories de billets" [ref=e224]:
                  - listitem [ref=e225]:
                    - generic [ref=e227]:
                      - generic [ref=e228]:
                        - heading "Entrée individuelle" [level=3] [ref=e229]
                        - paragraph [ref=e230]: 10 000 F CFA
                        - paragraph [ref=e231]: Frais de service en plus
                        - paragraph [ref=e232]: Disponible
                        - paragraph [ref=e233]: Place assise, dîner compris.
                      - group "Quantité Entrée individuelle" [ref=e234]:
                        - button "Retirer un billet Entrée individuelle" [disabled] [ref=e235]
                        - status [ref=e238]: "0"
                        - button "Ajouter un billet Entrée individuelle" [ref=e239] [cursor=pointer]
                  - listitem [ref=e242]:
                    - generic [ref=e245]:
                      - heading "Table de 8" [level=3] [ref=e246]
                      - paragraph [ref=e247]: 80 000 F CFA
                      - paragraph [ref=e248]: Frais de service en plus
                      - paragraph [ref=e249]: Complet
                      - paragraph [ref=e250]: Table réservée pour huit convives.
                - paragraph [ref=e251]: Choisissez au moins un billet avec le bouton « + ».
                - generic [ref=e252]:
                  - paragraph [ref=e253]:
                    - generic [ref=e254]: Payer avec
                    - generic [ref=e255]: Wave
                    - generic [ref=e257]: ou
                    - generic [ref=e258]: Orange Money
                  - paragraph [ref=e260]: Billet avec QR code dans Mes billets, dès le paiement
                  - paragraph [ref=e264]:
                    - generic [ref=e268]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
              - region "Achat des billets" [ref=e270]:
                - generic [ref=e271]:
                  - generic [ref=e272]:
                    - paragraph [ref=e273]: Paiement en attente
                    - paragraph [ref=e274]: Suivez-le ou annulez-le
                  - link "Suivre le paiement" [ref=e275] [cursor=pointer]:
                    - /url: /paiement/c76bdba3-daed-433b-ab83-723560dff343
  - contentinfo [ref=e278]:
    - heading "Pied de page" [level=2] [ref=e279]
    - navigation "Aide" [ref=e281]:
      - list [ref=e282]:
        - listitem [ref=e283]:
          - link "Aide" [ref=e284] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e286]:
          - link "Conditions" [ref=e287] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e288]:
          - link "Confidentialité" [ref=e289] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e290]:
          - link "Mentions légales" [ref=e291] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e292]:
      - generic [ref=e293]: © Event Village 2026
  - alert [ref=e294]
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
      |                                                                   ^ Error: contrôles bloquants de fiche-paiement-en-attente__mobile__sombre.png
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