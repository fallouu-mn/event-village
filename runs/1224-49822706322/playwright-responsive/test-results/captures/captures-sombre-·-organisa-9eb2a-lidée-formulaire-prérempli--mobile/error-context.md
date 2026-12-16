# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> salles-partenaire-modification — Partenaire — modification d’une salle validée (formulaire prérempli)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-partenaire-modification__mobile__sombre.png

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
            - link "Retour à la salle" [ref=e46] [cursor=pointer]:
              - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
            - generic [ref=e52]:
              - heading "Modifier la salle" [level=1] [ref=e53]
              - paragraph [ref=e54]: Salle des Fromagers
          - generic [ref=e55]:
            - status [ref=e56]:
              - generic [ref=e61]:
                - paragraph [ref=e62]: "Cette salle est validée : elle reste visible pendant vos modifications."
                - generic [ref=e63]: Un changement de prix, d’adresse, de nom ou de photos est signalé à l’équipe d’Event Village. Les réservations déjà faites gardent leurs montants et leur règle d’annulation.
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
                  - text: Salle des Fromagers
              - generic [ref=e75]:
                - generic [ref=e76]:
                  - generic [ref=e77]: Description
                  - generic [ref=e78]: 209 / 4000
                - textbox "Description" [ref=e79]:
                  - /placeholder: Ambiance, type de fêtes accueillies, services proposés…
                  - text: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - generic [ref=e80]:
                - generic [ref=e82]:
                  - text: Capacité (nombre de personnes)*
                  - generic [ref=e83]: (obligatoire)
                - textbox "Capacité (nombre de personnes) (obligatoire)" [ref=e84]:
                  - /placeholder: "Par exemple : 300"
                  - text: "350"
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
                    - text: "450000"
                - generic [ref=e98]:
                  - generic [ref=e99]: Prix par heure (F CFA)
                  - textbox "Prix par heure (F CFA)" [ref=e101]:
                    - /placeholder: Facultatif
                    - text: "60000"
                  - paragraph [ref=e102]: Facultatif. Laissez vide si la salle ne se loue qu’à la journée.
              - group "Acompte" [ref=e103]:
                - paragraph [ref=e105]: Le client paie l’acompte en réservant pour garder la date. La date est tenue 15 minutes le temps de payer l’acompte. Le solde est à payer au plus tard 7 jours avant la date ; pour une date plus proche, tout se paie en une fois.
                - generic [ref=e106]:
                  - generic [ref=e107] [cursor=pointer]:
                    - 'radio "Acompte d’Event Village : 30 % 30 % du prix, la valeur par défaut fixée par Event Village." [ref=e108]'
                    - generic [ref=e109]:
                      - generic [ref=e110]: "Acompte d’Event Village : 30 %"
                      - generic [ref=e111]: 30 % du prix, la valeur par défaut fixée par Event Village.
                  - generic [ref=e112] [cursor=pointer]:
                    - radio "Pourcentage du prix Vous choisissez la part du prix payée à la réservation." [checked] [ref=e113]
                    - generic [ref=e114]:
                      - generic [ref=e115]: Pourcentage du prix
                      - generic [ref=e116]: Vous choisissez la part du prix payée à la réservation.
                  - generic [ref=e117] [cursor=pointer]:
                    - radio "Montant fixe Le même acompte en francs CFA, quelle que soit la durée." [ref=e118]
                    - generic [ref=e119]:
                      - generic [ref=e120]: Montant fixe
                      - generic [ref=e121]: Le même acompte en francs CFA, quelle que soit la durée.
                - generic [ref=e122]:
                  - generic [ref=e124]:
                    - text: Acompte (en % du prix)*
                    - generic [ref=e125]: (obligatoire)
                  - textbox "Acompte (en % du prix) (obligatoire)" [ref=e126]:
                    - /placeholder: "Par exemple : 30"
                    - text: "40"
                  - paragraph [ref=e127]: De 1 à 100 %.
            - region [ref=e128]:
              - generic [ref=e129]:
                - generic [aria-hidden] [ref=e130]: "3"
                - generic [ref=e131]:
                  - heading "Règle d’annulation" [level=2] [ref=e132]
                  - paragraph [ref=e133]: Elle est montrée au client avant qu’il paie. Une réservation déjà faite garde la règle de sa création.
              - group "Choisissez la règle d’annulation" [ref=e134]:
                - generic [ref=e136] [cursor=pointer]:
                  - 'radio "Souple Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite." [ref=e137]'
                  - generic [ref=e138]:
                    - generic [ref=e139]: Souple
                    - generic [ref=e140]: "Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite."
                - generic [ref=e141] [cursor=pointer]:
                  - 'radio "Modérée Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite." [checked] [ref=e142]'
                  - generic [ref=e143]:
                    - generic [ref=e144]: Modérée
                    - generic [ref=e145]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=e146] [cursor=pointer]:
                  - 'radio "Stricte Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite." [ref=e147]'
                  - generic [ref=e148]:
                    - generic [ref=e149]: Stricte
                    - generic [ref=e150]: "Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite."
            - region [ref=e151]:
              - generic [ref=e152]:
                - generic [aria-hidden] [ref=e153]: "4"
                - generic [ref=e154]:
                  - heading "Adresse et position" [level=2] [ref=e155]
                  - paragraph [ref=e156]: Pour que les clients trouvent la salle.
              - generic [ref=e157]:
                - generic [ref=e158]:
                  - generic [ref=e160]:
                    - text: Adresse*
                    - generic [ref=e161]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=e162]:
                    - /placeholder: Rue, quartier, point de repère
                    - text: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                  - paragraph [ref=e163]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=e164]:
                  - generic [ref=e166]:
                    - text: Ville*
                    - generic [ref=e167]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=e169] [cursor=pointer]:
                    - option "Choisir la ville" [disabled]
                    - option "Cap Skirring"
                    - option "Dakar" [selected]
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
              - group "Position sur la carte (obligatoire)" [ref=e170]:
                - generic [ref=e171]:
                  - text: Position sur la carte*
                  - generic [ref=e172]: (obligatoire)
                - generic [ref=e173]:
                  - search "Rechercher un lieu" [ref=e174]:
                    - generic [ref=e175]:
                      - generic [ref=e176]:
                        - generic [ref=e177]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=e179]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=e180] [cursor=pointer]
                    - generic [ref=e186]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=e188]:
                    - paragraph [ref=e189]: Touchez la carte pour placer le repère à l’entrée du lieu. Un doigt fait défiler la page ; deux doigts, ou « Déplacer la carte », déplacent la carte.
                    - button "Ma position" [ref=e190] [cursor=pointer]
                  - generic [ref=e196]:
                    - region "Carte du lieu" [ref=e197]:
                      - img "Repère de la position du lieu" [ref=e198] [cursor=pointer]
                      - generic:
                        - generic [ref=e199]:
                          - button "Zoom avant" [ref=e200] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=e201] [cursor=pointer]: −
                        - generic [ref=e202]:
                          - text: ©
                          - link "Stadia Maps" [ref=e203] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=e204] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=e205] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - button "Déplacer la carte" [ref=e206] [cursor=pointer]
                  - generic [ref=e214]:
                    - generic [ref=e215]:
                      - generic [ref=e216]: Latitude
                      - textbox "Latitude" [ref=e218]:
                        - /placeholder: "Par exemple : 14.6937"
                        - text: "14.6712"
                    - generic [ref=e219]:
                      - generic [ref=e220]: Longitude
                      - textbox "Longitude" [ref=e222]:
                        - /placeholder: "Par exemple : -17.4441"
                        - text: "-17.437"
                  - status [ref=e223]:
                    - generic [ref=e227]: Position choisie
            - region [ref=e228]:
              - generic [ref=e229]:
                - generic [aria-hidden] [ref=e230]: "5"
                - generic [ref=e231]:
                  - heading "Équipements" [level=2] [ref=e232]
                  - paragraph [ref=e233]: "Touchez un équipement pour l’ajouter ou le retirer (30 au plus). Choisis : 8."
              - group "Équipements proposés" [ref=e234]:
                - button "Climatisation" [pressed] [ref=e235] [cursor=pointer]
                - button "Sonorisation" [pressed] [ref=e238] [cursor=pointer]
                - button "Éclairage" [ref=e241] [cursor=pointer]
                - button "Scène" [pressed] [ref=e242] [cursor=pointer]
                - button "Parking" [ref=e245] [cursor=pointer]
                - button "Cuisine" [ref=e246] [cursor=pointer]
                - button "Groupe électrogène" [pressed] [ref=e247] [cursor=pointer]
                - button "Wi-Fi" [ref=e250] [cursor=pointer]
                - button "Tables et chaises" [ref=e251] [cursor=pointer]
                - button "Vestiaire" [ref=e252] [cursor=pointer]
                - button "Accès en fauteuil roulant" [ref=e253] [cursor=pointer]
                - button "Espace extérieur" [ref=e254] [cursor=pointer]
              - generic [ref=e255]:
                - paragraph [ref=e256]: Vos équipements
                - group "Vos équipements" [ref=e257]:
                  - button "Retirer Piste de danse" [pressed] [ref=e258] [cursor=pointer]: Piste de danse
                  - button "Retirer Cuisine équipée" [pressed] [ref=e261] [cursor=pointer]: Cuisine équipée
                  - button "Retirer Parking surveillé" [pressed] [ref=e264] [cursor=pointer]: Parking surveillé
                  - button "Retirer Terrasse" [pressed] [ref=e267] [cursor=pointer]: Terrasse
              - generic [ref=e270]:
                - generic [ref=e271]:
                  - generic [ref=e272]: Autre équipement
                  - textbox "Autre équipement" [ref=e274]:
                    - /placeholder: "Par exemple : Piste de danse"
                - button "Ajouter" [ref=e275] [cursor=pointer]
            - region [ref=e279]:
              - generic [ref=e280]:
                - generic [aria-hidden] [ref=e281]: "6"
                - generic [ref=e282]:
                  - heading "Photos" [level=2] [ref=e283]
                  - paragraph [ref=e284]: "De 1 à 12 photos. La première est la photo principale, montrée sur la carte de la salle. Photos : 1 sur 12."
              - list "Photos de la salle, dans l’ordre d’affichage" [ref=e285]:
                - listitem [ref=e286]:
                  - generic [ref=e287]:
                    - img "Photo principale de la salle" [ref=e288]
                    - generic [ref=e289]: Photo principale
                  - generic [ref=e290]:
                    - generic [ref=e291]: "1"
                    - generic [ref=e292]:
                      - button "Placer la photo 1 avant" [disabled] [ref=e293]
                      - button "Placer la photo 1 après" [disabled] [ref=e297]
                      - button "Retirer la photo 1" [ref=e301] [cursor=pointer]
              - paragraph [ref=e306]
              - generic [ref=e307]:
                - generic [ref=e308]: Ajouter une autre photo
                - button "Ajouter une autre photo" [ref=e309]
                - generic [ref=e310] [cursor=pointer]: Choisir une image ou la déposer ici
                - paragraph [ref=e317]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; elle est enregistrée dans un format léger pour s’afficher vite.
            - generic [ref=e318]:
              - link "Annuler" [ref=e319] [cursor=pointer]:
                - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
              - button "Enregistrer les modifications" [ref=e321] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e328]:
        - link "Accueil" [ref=e329] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e336] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e340] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e348] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e352] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e357]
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
      |                                                                   ^ Error: contrôles bloquants de salles-partenaire-modification__mobile__sombre.png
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