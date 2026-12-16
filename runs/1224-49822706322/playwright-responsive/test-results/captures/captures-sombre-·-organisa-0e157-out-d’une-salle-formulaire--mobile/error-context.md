# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> salles-partenaire-ajout — Partenaire — ajout d’une salle (formulaire)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-partenaire-ajout__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes salles" [ref=e46] [cursor=pointer]:
              - /url: /partner/halls
            - generic [ref=e52]:
              - heading "Ajouter une salle" [level=1] [ref=e53]
              - paragraph [ref=e54]: Décrivez la salle, son prix, sa règle d’annulation et ajoutez des photos.
          - generic [ref=e55]:
            - status [ref=e56]:
              - generic [ref=e61]:
                - paragraph [ref=e62]: La salle sera vérifiée par l’équipe d’Event Village avant d’être visible.
                - generic [ref=e63]: Vous recevrez un message dès qu’elle aura été examinée. Les champs marqués d’un astérisque sont obligatoires.
            - region [ref=e64]:
              - generic [ref=e65]:
                - generic [aria-hidden] [ref=e66]: "1"
                - generic [ref=e67]:
                  - heading "La salle" [level=2] [ref=e68]
                  - paragraph [ref=e69]: Ce que les clients voient en premier.
              - generic [ref=e70]:
                - generic [ref=e72]:
                  - text: Nom de la salle*
                  - generic [ref=e73]: (obligatoire)
                - textbox "Nom de la salle (obligatoire)" [ref=e74]:
                  - /placeholder: "Par exemple : Salle des fêtes Les Almadies"
              - generic [ref=e75]:
                - generic [ref=e76]:
                  - generic [ref=e77]: Description
                  - generic [ref=e78]: 0 / 4000
                - textbox "Description" [ref=e79]:
                  - /placeholder: Ambiance, type de fêtes accueillies, services proposés…
              - generic [ref=e80]:
                - generic [ref=e82]:
                  - text: Capacité (nombre de personnes)*
                  - generic [ref=e83]: (obligatoire)
                - textbox "Capacité (nombre de personnes) (obligatoire)" [ref=e84]:
                  - /placeholder: "Par exemple : 300"
                - paragraph [ref=e85]: Nombre de personnes que la salle peut accueillir.
            - region [ref=e86]:
              - generic [ref=e87]:
                - generic [aria-hidden] [ref=e88]: "2"
                - generic [ref=e89]:
                  - heading "Prix et acompte" [level=2] [ref=e90]
                  - paragraph [ref=e91]: Les frais de service d’Event Village s’ajoutent au prix et sont montrés au client avant qu’il paie.
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - generic [ref=e95]:
                    - text: Prix par jour (F CFA)*
                    - generic [ref=e96]: (obligatoire)
                  - textbox "Prix par jour (F CFA) (obligatoire)" [ref=e97]:
                    - /placeholder: "Par exemple : 150 000"
                - generic [ref=e98]:
                  - generic [ref=e99]: Prix par heure (F CFA)
                  - textbox "Prix par heure (F CFA)" [ref=e101]:
                    - /placeholder: Facultatif
                  - paragraph [ref=e102]: Facultatif. Laissez vide si la salle ne se loue qu’à la journée.
              - group "Acompte" [ref=e103]:
                - paragraph [ref=e105]: Le client paie l’acompte en réservant pour garder la date. La date est tenue 15 minutes le temps de payer l’acompte. Le solde est à payer au plus tard 7 jours avant la date ; pour une date plus proche, tout se paie en une fois.
                - generic [ref=e106]:
                  - generic [ref=e107] [cursor=pointer]:
                    - 'radio "Acompte d’Event Village : 30 % 30 % du prix, la valeur par défaut fixée par Event Village." [checked] [ref=e108]'
                    - generic [ref=e109]:
                      - generic [ref=e110]: "Acompte d’Event Village : 30 %"
                      - generic [ref=e111]: 30 % du prix, la valeur par défaut fixée par Event Village.
                  - generic [ref=e112] [cursor=pointer]:
                    - radio "Pourcentage du prix Vous choisissez la part du prix payée à la réservation." [ref=e113]
                    - generic [ref=e114]:
                      - generic [ref=e115]: Pourcentage du prix
                      - generic [ref=e116]: Vous choisissez la part du prix payée à la réservation.
                  - generic [ref=e117] [cursor=pointer]:
                    - radio "Montant fixe Le même acompte en francs CFA, quelle que soit la durée." [ref=e118]
                    - generic [ref=e119]:
                      - generic [ref=e120]: Montant fixe
                      - generic [ref=e121]: Le même acompte en francs CFA, quelle que soit la durée.
            - region [ref=e122]:
              - generic [ref=e123]:
                - generic [aria-hidden] [ref=e124]: "3"
                - generic [ref=e125]:
                  - heading "Règle d’annulation" [level=2] [ref=e126]
                  - paragraph [ref=e127]: Elle est montrée au client avant qu’il paie.
              - group "Choisissez la règle d’annulation" [ref=e128]:
                - generic [ref=e130] [cursor=pointer]:
                  - 'radio "Souple Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite." [ref=e131]'
                  - generic [ref=e132]:
                    - generic [ref=e133]: Souple
                    - generic [ref=e134]: "Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite."
                - generic [ref=e135] [cursor=pointer]:
                  - 'radio "Modérée Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite." [checked] [ref=e136]'
                  - generic [ref=e137]:
                    - generic [ref=e138]: Modérée
                    - generic [ref=e139]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=e140] [cursor=pointer]:
                  - 'radio "Stricte Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite." [ref=e141]'
                  - generic [ref=e142]:
                    - generic [ref=e143]: Stricte
                    - generic [ref=e144]: "Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite."
            - region [ref=e145]:
              - generic [ref=e146]:
                - generic [aria-hidden] [ref=e147]: "4"
                - generic [ref=e148]:
                  - heading "Adresse et position" [level=2] [ref=e149]
                  - paragraph [ref=e150]: Pour que les clients trouvent la salle.
              - generic [ref=e151]:
                - generic [ref=e152]:
                  - generic [ref=e154]:
                    - text: Adresse*
                    - generic [ref=e155]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=e156]:
                    - /placeholder: Rue, quartier, point de repère
                  - paragraph [ref=e157]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=e158]:
                  - generic [ref=e160]:
                    - text: Ville*
                    - generic [ref=e161]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=e163] [cursor=pointer]:
                    - option "Choisir la ville" [disabled] [selected]
                    - option "Cap Skirring"
                    - option "Dakar"
                    - option "Diamniadio"
                    - option "Diourbel"
                    - option "Fatick"
                    - option "Guédiawaye"
                    - option "Joal-Fadiouth"
                    - option "Kaffrine"
                    - option "Kaolack"
                    - option "Kédougou"
                    - option "Kolda"
                    - option "Louga"
                    - option "Matam"
                    - option "Mbacké"
                    - option "Mbour"
                    - option "Pikine"
                    - option "Richard-Toll"
                    - option "Rufisque"
                    - option "Saint-Louis"
                    - option "Saly"
                    - option "Sédhiou"
                    - option "Tambacounda"
                    - option "Thiès"
                    - option "Tivaouane"
                    - option "Touba"
                    - option "Ziguinchor"
                    - option "Autre ville"
              - group "Position sur la carte (obligatoire)" [ref=e164]:
                - generic [ref=e165]:
                  - text: Position sur la carte*
                  - generic [ref=e166]: (obligatoire)
                - generic [ref=e167]:
                  - search "Rechercher un lieu" [ref=e168]:
                    - generic [ref=e169]:
                      - generic [ref=e170]:
                        - generic [ref=e171]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=e173]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=e174] [cursor=pointer]
                    - generic [ref=e180]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=e182]:
                    - paragraph [ref=e183]: Touchez la carte pour placer le repère à l’entrée du lieu. Un doigt fait défiler la page ; deux doigts, ou « Déplacer la carte », déplacent la carte.
                    - button "Ma position" [ref=e184] [cursor=pointer]
                  - generic [ref=e190]:
                    - region "Carte du lieu" [ref=e191]:
                      - generic:
                        - generic [ref=e192]:
                          - button "Zoom avant" [ref=e193] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=e194] [cursor=pointer]: −
                        - generic [ref=e195]:
                          - text: ©
                          - link "Stadia Maps" [ref=e196] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=e197] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=e198] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - button "Déplacer la carte" [ref=e199] [cursor=pointer]
                  - generic [ref=e207]:
                    - generic [ref=e208]:
                      - generic [ref=e209]: Latitude
                      - textbox "Latitude" [ref=e211]:
                        - /placeholder: "Par exemple : 14.6937"
                    - generic [ref=e212]:
                      - generic [ref=e213]: Longitude
                      - textbox "Longitude" [ref=e215]:
                        - /placeholder: "Par exemple : -17.4441"
            - region [ref=e216]:
              - generic [ref=e217]:
                - generic [aria-hidden] [ref=e218]: "5"
                - generic [ref=e219]:
                  - heading "Équipements" [level=2] [ref=e220]
                  - paragraph [ref=e221]: "Touchez un équipement pour l’ajouter ou le retirer (30 au plus). Choisis : 0."
              - group "Équipements proposés" [ref=e222]:
                - button "Climatisation" [ref=e223] [cursor=pointer]
                - button "Sonorisation" [ref=e224] [cursor=pointer]
                - button "Éclairage" [ref=e225] [cursor=pointer]
                - button "Scène" [ref=e226] [cursor=pointer]
                - button "Parking" [ref=e227] [cursor=pointer]
                - button "Cuisine" [ref=e228] [cursor=pointer]
                - button "Groupe électrogène" [ref=e229] [cursor=pointer]
                - button "Wi-Fi" [ref=e230] [cursor=pointer]
                - button "Tables et chaises" [ref=e231] [cursor=pointer]
                - button "Vestiaire" [ref=e232] [cursor=pointer]
                - button "Accès en fauteuil roulant" [ref=e233] [cursor=pointer]
                - button "Espace extérieur" [ref=e234] [cursor=pointer]
              - generic [ref=e235]:
                - generic [ref=e236]:
                  - generic [ref=e237]: Autre équipement
                  - textbox "Autre équipement" [ref=e239]:
                    - /placeholder: "Par exemple : Piste de danse"
                - button "Ajouter" [ref=e240] [cursor=pointer]
            - region [ref=e244]:
              - generic [ref=e245]:
                - generic [aria-hidden] [ref=e246]: "6"
                - generic [ref=e247]:
                  - heading "Photos" [level=2] [ref=e248]
                  - paragraph [ref=e249]: "De 1 à 12 photos. La première est la photo principale, montrée sur la carte de la salle. Photos : 0 sur 12."
              - paragraph [ref=e250]
              - generic [ref=e251]:
                - generic [ref=e252]:
                  - text: Ajouter une photo*
                  - generic [ref=e253]: (obligatoire)
                - button "Ajouter une photo (obligatoire)" [ref=e254]
                - generic [ref=e255] [cursor=pointer]: Choisir une image ou la déposer ici
                - paragraph [ref=e262]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; elle est enregistrée dans un format léger pour s’afficher vite.
            - generic [ref=e263]:
              - link "Annuler" [ref=e264] [cursor=pointer]:
                - /url: /partner/halls
              - button "Envoyer la salle" [ref=e266] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e272]:
        - link "Accueil" [ref=e273] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e280] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e284] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e292] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e296] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e301]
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
      |                                                                   ^ Error: contrôles bloquants de salles-partenaire-ajout__mobile__sombre.png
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