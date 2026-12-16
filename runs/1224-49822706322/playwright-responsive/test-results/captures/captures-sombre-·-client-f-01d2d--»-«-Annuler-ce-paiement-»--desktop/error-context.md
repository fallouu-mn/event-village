# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> fiche-paiement-en-attente — Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de fiche-paiement-en-attente__ordinateur__sombre.png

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
        - region [ref=e49]:
          - generic [ref=e51]:
            - link "Retour aux événements" [ref=e52] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e55]: Retour aux événements
            - generic [ref=e56]:
              - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e57] [cursor=pointer]'
              - button "Partager l’événement" [ref=e60] [cursor=pointer]:
                - generic [aria-hidden] [ref=e67]: Partager
          - generic [ref=e68]:
            - img "Affiche de l’événement Gala des entrepreneurs du Saloum" [ref=e70]
            - generic [ref=e71]:
              - generic [ref=e72]: Salles & Réceptions
              - heading "Gala des entrepreneurs du Saloum" [level=1] [ref=e75]
              - paragraph [ref=e76]: Organisé par Saloum Culture
              - list "Date et lieu" [ref=e77]:
                - listitem [ref=e78]:
                  - generic [ref=e81]:
                    - generic [ref=e82]: Mercredi 6 janvier 2027 à 19:30
                    - generic [ref=e83]: Jusqu’au jeudi 7 janvier à 00:30
                - listitem [ref=e84]:
                  - generic [ref=e88]:
                    - generic [ref=e89]: Salle des Palétuviers
                    - generic [ref=e90]: Salle des Palétuviers, Kaolack · Kaolack
        - generic [ref=e92]:
          - status [ref=e93]:
            - generic [ref=e99]:
              - paragraph [ref=e100]: Un paiement est déjà en attente pour cet événement
              - generic [ref=e101]:
                - paragraph [ref=e102]:
                  - text: Paiement de 10 500 F CFA par Orange Money à valider avant
                  - time [ref=e103]: 18:44
                  - text: ". Un seul paiement à la fois pour cet événement : suivez celui-ci, ou annulez-le pour en lancer un autre."
                - paragraph [ref=e104]:
                  - generic [aria-hidden] [ref=e108]: 3 h 24 min 00 s pour finir le paiement
                  - generic [ref=e109]: 3 heures et 24 minutes pour finir le paiement
            - generic [ref=e111]:
              - link "Suivre le paiement" [ref=e112] [cursor=pointer]:
                - /url: /paiement/c76bdba3-daed-433b-ab83-723560dff343
              - button "Annuler ce paiement" [ref=e114] [cursor=pointer]
          - generic [ref=e116]:
            - article [ref=e117]:
              - list "Infos de l’événement" [ref=e118]:
                - listitem [ref=e119]:
                  - generic [ref=e123]:
                    - paragraph [ref=e124]: Billet dans l’application
                    - paragraph [ref=e125]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e126]:
                - heading "À propos" [level=2] [ref=e127]
                - paragraph [ref=e128]: Dîner de gala et remise des trophées de l’entrepreneuriat local. Tenue de soirée souhaitée.
              - region [ref=e129]:
                - heading "Programme" [level=2] [ref=e130]
                - list [ref=e131]:
                  - listitem [ref=e132]:
                    - generic [ref=e134]:
                      - paragraph [ref=e135]: 19:30
                      - generic [ref=e136]: Activité
                    - paragraph [ref=e138]: Cocktail d’accueil
                  - listitem [ref=e139]:
                    - generic [ref=e141]:
                      - paragraph [ref=e142]: 20:30
                      - generic [ref=e143]: Intervenant
                    - paragraph [ref=e145]: Discours d’ouverture
                    - paragraph [ref=e146]: Chambre des métiers (représentant)
                  - listitem [ref=e147]:
                    - generic [ref=e149]:
                      - paragraph [ref=e150]: 21:30
                      - generic [ref=e151]: Activité
                    - paragraph [ref=e153]: Remise des trophées
              - region [ref=e154]:
                - heading "Lieu et accès" [level=2] [ref=e155]
                - generic [ref=e156]:
                  - paragraph [ref=e157]: Salle des Palétuviers
                  - paragraph [ref=e158]: Salle des Palétuviers, Kaolack · Kaolack
                - generic [ref=e159]:
                  - img "Gala des entrepreneurs du Saloum, Salle des Palétuviers" [ref=e166]:
                    - generic [ref=e167]: Gala des entrepreneurs du S…
                  - button "Afficher la carte" [ref=e171] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e176] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.1652,-16.0758
                - generic [ref=e186]:
                  - generic [ref=e193]:
                    - paragraph [ref=e194]: Stationnement
                    - generic [ref=e195]: Stationnement surveillé à proximité.
                  - generic [ref=e201]:
                    - paragraph [ref=e202]: Paiement
                    - generic [ref=e203]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                  - generic [ref=e209]:
                    - paragraph [ref=e210]: Règlement et consignes
                    - generic [ref=e211]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e212]:
                - generic [ref=e214]:
                  - paragraph [ref=e215]: Organisateur
                  - paragraph [ref=e216]: Saloum Culture
                - 'link "Voir sa page : Saloum Culture" [ref=e217] [cursor=pointer]':
                  - /url: /p/saloum-culture
                  - text: Voir sa page
                  - generic [ref=e220]: ": Saloum Culture"
              - paragraph [ref=e221]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e222] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=4e7bc337-0052-4455-87db-0c06e0bb73ea
            - complementary [ref=e223]:
              - generic [ref=e224]:
                - generic [ref=e226]:
                  - heading "Billetterie" [level=2] [ref=e227]
                  - paragraph [ref=e228]: "Choisissez vos billets : places mises à jour en direct."
                - list "Catégories de billets" [ref=e229]:
                  - listitem [ref=e230]:
                    - generic [ref=e232]:
                      - generic [ref=e233]:
                        - heading "Entrée individuelle" [level=3] [ref=e234]
                        - paragraph [ref=e235]: 10 000 F CFA
                        - paragraph [ref=e236]: Frais de service en plus
                        - paragraph [ref=e237]: Disponible
                        - paragraph [ref=e238]: Place assise, dîner compris.
                      - group "Quantité Entrée individuelle" [ref=e239]:
                        - button "Retirer un billet Entrée individuelle" [disabled] [ref=e240]
                        - status [ref=e243]: "0"
                        - button "Ajouter un billet Entrée individuelle" [ref=e244] [cursor=pointer]
                  - listitem [ref=e247]:
                    - generic [ref=e250]:
                      - heading "Table de 8" [level=3] [ref=e251]
                      - paragraph [ref=e252]: 80 000 F CFA
                      - paragraph [ref=e253]: Frais de service en plus
                      - paragraph [ref=e254]: Complet
                      - paragraph [ref=e255]: Table réservée pour huit convives.
                - paragraph [ref=e256]: Choisissez au moins un billet avec le bouton « + ».
                - generic [ref=e257]:
                  - paragraph [ref=e258]:
                    - generic [ref=e259]: Payer avec
                    - generic [ref=e260]: Wave
                    - generic [ref=e262]: ou
                    - generic [ref=e263]: Orange Money
                  - paragraph [ref=e265]: Billet avec QR code dans Mes billets, dès le paiement
                  - paragraph [ref=e269]:
                    - generic [ref=e273]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=e275]:
    - heading "Pied de page" [level=2] [ref=e276]
    - generic [ref=e277]:
      - generic [ref=e278]:
        - paragraph [ref=e279]: Event Village
        - paragraph [ref=e280]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e281]:
        - paragraph [ref=e282]: Sortir
        - list [ref=e283]:
          - listitem [ref=e284]:
            - link "Explorer" [ref=e285] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e286]:
            - link "Ce week-end" [ref=e287] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e288]:
            - link "Gratuits" [ref=e289] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e290]:
        - paragraph [ref=e291]: Réserver
        - list [ref=e292]:
          - listitem [ref=e293]:
            - link "Salles de fête" [ref=e294] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e295]:
            - link "Restaurants et tables" [ref=e296] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e297]:
        - paragraph [ref=e298]: Professionnels
        - list [ref=e299]:
          - listitem [ref=e300]:
            - link "Vendre mes billets" [ref=e301] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e302]:
            - link "Proposer ma salle" [ref=e303] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e304]:
        - paragraph [ref=e305]: Aide
        - list [ref=e306]:
          - listitem [ref=e307]:
            - link "Aide et contact" [ref=e308] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e310]:
            - link "Conditions" [ref=e311] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e312]:
            - link "Confidentialité" [ref=e313] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e314]:
            - link "Mentions légales" [ref=e315] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e316]:
      - generic [ref=e317]: © Event Village 2026
  - alert [ref=e318]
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
      |                                                                   ^ Error: contrôles bloquants de fiche-paiement-en-attente__ordinateur__sombre.png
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