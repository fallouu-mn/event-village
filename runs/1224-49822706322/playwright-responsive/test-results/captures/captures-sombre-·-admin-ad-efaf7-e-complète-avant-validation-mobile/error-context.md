# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · admin >> admin-fiche-en-attente — Administration — fiche complète avant validation
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-fiche-en-attente__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 40 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "40"
            - link "Mon profil (Aïda Diallo)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AD
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Retour aux événements" [ref=e46] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e54]: En attente de validation
                  - generic [ref=e57]: Festivals
                - heading "Festival des musiques du Saloum" [level=1] [ref=e58]
                - paragraph [ref=e59]: Sine-Saloum Culture & Loisirs · lun. 18 janv. 2027 à 17:00
              - generic [ref=e60]:
                - button "Refuser" [ref=e61] [cursor=pointer]
                - button "Valider" [ref=e63] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=e65] [cursor=pointer]:
                  - /url: /partner/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
                - link "Équipe de cet événement" [ref=e71] [cursor=pointer]:
                  - /url: /partner/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3?tab=equipe
          - generic [ref=e79]:
            - generic [ref=e80]:
              - region [ref=e81]:
                - heading "Dates et lieu" [level=2] [ref=e82]
                - generic [ref=e83]:
                  - generic [ref=e84]:
                    - term [ref=e85]: Début
                    - definition [ref=e89]: lun. 18 janv. 2027 à 17:00
                  - generic [ref=e90]:
                    - term [ref=e91]: Fin
                    - definition [ref=e96]: mar. 19 janv. 2027 à 00:00
                  - generic [ref=e97]:
                    - term [ref=e98]: Lieu
                    - definition [ref=e103]: Parc de la Promenade, Kaolack
                  - generic [ref=e104]:
                    - term [ref=e105]: Jauge déclarée
                    - definition [ref=e112]: 1 000 personnes
                - generic [ref=e113]:
                  - 'region "Carte : Parc de la Promenade" [ref=e114]':
                    - generic:
                      - 'img "Emplacement : Parc de la Promenade" [ref=e115] [cursor=pointer]'
                      - generic [ref=e116]:
                        - strong [ref=e119]: Parc de la Promenade
                        - button "Fermer la bulle" [ref=e121] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=e122]:
                        - button "Zoom avant" [ref=e123] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=e124] [cursor=pointer]: −
                      - generic [ref=e125]:
                        - text: ©
                        - link "Stadia Maps" [ref=e126] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=e127] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=e128] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=e129] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.144,-16.066
                - generic [ref=e139]:
                  - generic [ref=e140]:
                    - term [ref=e141]: Adresse
                    - definition [ref=e142]: Parc de la Promenade, Kaolack
                  - generic [ref=e143]:
                    - term [ref=e144]: Stationnement
                    - definition [ref=e145]: Stationnement surveillé à proximité.
                  - generic [ref=e146]:
                    - term [ref=e147]: Règlement
                    - definition [ref=e148]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region [ref=e149]:
                - heading "Description" [level=2] [ref=e150]
                - paragraph [ref=e151]: Deux jours de concerts gratuits pour les moins de douze ans, scène jeunes talents et village associatif.
              - region [ref=e152]:
                - heading "Programme" [level=2] [ref=e153]
                - list [ref=e154]:
                  - listitem [ref=e155]:
                    - generic [ref=e156]: 17:00
                    - generic [ref=e158]:
                      - generic [ref=e159]: Scène jeunes talents
                      - generic [ref=e160]: Artiste
                  - listitem [ref=e162]:
                    - generic [ref=e163]: 20:00
                    - generic [ref=e164]:
                      - generic [ref=e165]:
                        - generic [ref=e166]: Tête d’affiche
                        - generic [ref=e167]: Artiste
                      - paragraph [ref=e169]: Orchestre du Sine
              - region [ref=e170]:
                - heading "Catégories et prix" [level=2] [ref=e171]
                - list "Catégories de billets, tous canaux et inactives comprises" [ref=e173]:
                  - listitem [ref=e174]:
                    - generic [ref=e175]: Pass journée
                    - generic [ref=e176]:
                      - term [ref=e177]: Catégorie
                      - definition [ref=e178]:
                        - generic [ref=e179]:
                          - generic [ref=e180]: Pass journée
                          - generic [ref=e181]: Une journée.
                      - term [ref=e182]: Prix
                      - definition [ref=e183]: 3 000 F CFA
                      - term [ref=e184]: Quantité mise en vente
                      - definition [ref=e185]: "800"
                      - term [ref=e186]: Période de vente
                      - definition [ref=e187]:
                        - generic [ref=e188]: Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement
                      - term [ref=e189]: Par commande
                      - definition [ref=e190]: 10 au plus
                      - term [ref=e191]: Au contrôle
                      - definition [ref=e192]:
                        - generic [ref=e193]:
                          - generic [ref=e194]: Blanc
                          - generic [ref=e197]: Aucune consigne
                      - term [ref=e198]: Canaux et état
                      - definition [ref=e199]:
                        - generic [ref=e200]:
                          - generic [ref=e201]: En ligne et au guichet
                          - generic [ref=e203]: Active
                  - listitem [ref=e205]:
                    - generic [ref=e206]: Pass deux jours
                    - generic [ref=e207]:
                      - term [ref=e208]: Catégorie
                      - definition [ref=e209]:
                        - generic [ref=e210]:
                          - generic [ref=e211]: Pass deux jours
                          - generic [ref=e212]: Les deux journées.
                      - term [ref=e213]: Prix
                      - definition [ref=e214]: 5 000 F CFA
                      - term [ref=e215]: Quantité mise en vente
                      - definition [ref=e216]: "200"
                      - term [ref=e217]: Période de vente
                      - definition [ref=e218]:
                        - generic [ref=e219]: Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement
                      - term [ref=e220]: Par commande
                      - definition [ref=e221]: 10 au plus
                      - term [ref=e222]: Au contrôle
                      - definition [ref=e223]:
                        - generic [ref=e224]:
                          - generic [ref=e225]: Noir
                          - generic [ref=e228]: Aucune consigne
                      - term [ref=e229]: Canaux et état
                      - definition [ref=e230]:
                        - generic [ref=e231]:
                          - generic [ref=e232]: En ligne et au guichet
                          - generic [ref=e234]: Active
              - region [ref=e236]:
                - heading "Contrôle à l’entrée" [level=2] [ref=e237]
                - paragraph [ref=e238]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=e239]:
              - region [ref=e240]:
                - heading "Affiche" [level=2] [ref=e241]
                - img "Affiche de « Festival des musiques du Saloum »" [ref=e242]
              - region [ref=e243]:
                - heading "Organisateur" [level=2] [ref=e244]
                - generic [ref=e245]:
                  - generic [ref=e246]:
                    - term [ref=e247]: Structure
                    - definition [ref=e253]:
                      - text: Sine-Saloum Culture & Loisirs
                      - generic [ref=e254]: Saloum Culture
                      - generic [ref=e255]: Compte validé
                  - generic [ref=e258]:
                    - term [ref=e259]: Responsable
                    - definition [ref=e266]: Ousmane Faye
                  - generic [ref=e267]:
                    - term [ref=e268]: Téléphone
                    - definition [ref=e272]:
                      - link "+221700000102" [ref=e273] [cursor=pointer]:
                        - /url: tel:+221700000102
                  - generic [ref=e274]:
                    - term [ref=e275]: Email
                    - definition [ref=e280]:
                      - link "ousmane.faye@demo.eventvillage.local" [ref=e281] [cursor=pointer]:
                        - /url: mailto:ousmane.faye@demo.eventvillage.local
                  - generic [ref=e282]:
                    - term [ref=e283]: Ville
                    - definition [ref=e288]: Kaolack
              - region [ref=e289]:
                - heading "Historique des statuts" [level=2] [ref=e290]
                - list [ref=e291]:
                  - listitem [ref=e292]:
                    - paragraph [ref=e294]: Brouillon → En attente de validation
                    - paragraph [ref=e295]: Ousmane Faye (Partenaire) · Changement de statut
                    - paragraph [ref=e296]:
                      - time [ref=e297]: mer. 16 déc. 2026 à 14:43
                  - listitem [ref=e298]:
                    - paragraph [ref=e300]: "Création : Brouillon"
                    - paragraph [ref=e301]: Ousmane Faye (Partenaire) · Création
                    - paragraph [ref=e302]:
                      - time [ref=e303]: mer. 16 déc. 2026 à 14:43
    - navigation "Navigation rapide":
      - generic [ref=e304]:
        - link "Accueil" [ref=e305] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e312] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e316]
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
      |                                                                   ^ Error: contrôles bloquants de admin-fiche-en-attente__mobile__sombre.png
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